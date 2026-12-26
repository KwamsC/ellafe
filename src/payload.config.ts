import fs from "fs";
import path from "path";
import { sqliteD1Adapter } from "@payloadcms/db-d1-sqlite";
import { resendAdapter } from "@payloadcms/email-resend";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";
import {
  CloudflareContext,
  getCloudflareContext,
} from "@opennextjs/cloudflare";
import { GetPlatformProxyOptions } from "wrangler";

import { Users } from "./collections/Users";
import { Media } from "./collections/Media";
import { Pages } from "./collections/Pages";
import { Categories } from "./collections/Categories";
import { plugins } from "./plugins";
import { defaultLexical } from "@/fields/defaultLexical";
import { Header } from "./globals/Header/config";
import { Footer } from "./globals/Footer/config";
import { HomepageIntro } from "./globals/HomepageIntro/config";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const realpath = (value: string) =>
  fs.existsSync(value) ? fs.realpathSync(value) : undefined;

const isCLI = process.argv.some((value) =>
  realpath(value)?.endsWith(path.join("payload", "bin.js")),
);
const isProduction = process.env.NODE_ENV === "production";

const serializeLogValue = (value: unknown): unknown => {
  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message,
      stack: value.stack,
    };
  }

  if (Array.isArray(value)) {
    return value.map((entry) => serializeLogValue(entry));
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [
        key,
        serializeLogValue(entry),
      ]),
    );
  }

  return value;
};

const createLog =
  (level: string, fn: typeof console.log) =>
  (objOrMsg: object | string, msg?: string) => {
    try {
      if (typeof objOrMsg === "string") {
        fn(JSON.stringify({ level, msg: objOrMsg }));
        return;
      }

      const payload = serializeLogValue(objOrMsg);
      const serialized =
        payload && typeof payload === "object" ? payload : { value: payload };
      fn(
        JSON.stringify({
          level,
          ...serialized,
          msg: msg ?? (serialized as { msg?: string }).msg,
        }),
      );
    } catch {
      fn(
        JSON.stringify({
          level,
          msg: msg ?? "Failed to serialize log payload",
        }),
      );
    }
  };

const cloudflareLogger = {
  level: process.env.PAYLOAD_LOG_LEVEL || "info",
  trace: createLog("trace", console.debug),
  debug: createLog("debug", console.debug),
  info: createLog("info", console.log),
  warn: createLog("warn", console.warn),
  error: createLog("error", console.error),
  fatal: createLog("fatal", console.error),
  silent: () => {},
} as any; // Use PayloadLogger type when it's exported

const cloudflare =
  isCLI || !isProduction
    ? await getCloudflareContextFromWrangler()
    : await getCloudflareContext({ async: true });

export default buildConfig({
  auth: {
    // Cloudflare Workers rejects PBKDF2 iteration counts above 100,000.
    passwordHashIterations: 100000,
  },
  admin: {
    user: Users.slug,
    components: {
      beforeLogin: ["@/components/BeforeLogin#BeforeLogin"],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    livePreview: {
      breakpoints: [
        {
          label: "Mobile",
          name: "mobile",
          width: 375,
          height: 667,
        },
        {
          label: "Tablet",
          name: "tablet",
          width: 768,
          height: 1024,
        },
        {
          label: "Desktop",
          name: "desktop",
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  collections: [Users, Pages, Categories, Media],
  globals: [Header, Footer, HomepageIntro],
  editor: defaultLexical,
  email: resendAdapter({
    apiKey: process.env.RESEND_API_KEY || "",
    defaultFromAddress: process.env.EMAIL_FROM_ADDRESS || "orders@example.com",
    defaultFromName: process.env.EMAIL_FROM_NAME || "Ella'Fe",
  }),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: sqliteD1Adapter({
    binding: cloudflare.env.D1,
  }),
  logger: isProduction ? cloudflareLogger : undefined,
  plugins,
});

// Adapted from https://github.com/opennextjs/opennextjs-cloudflare/blob/d00b3a13e42e65aad76fba41774815726422cc39/packages/cloudflare/src/api/cloudflare-context.ts#L328C36-L328C46
function getCloudflareContextFromWrangler(): Promise<CloudflareContext> {
  return import(
    /* webpackIgnore: true */ `${"__wrangler".replaceAll("_", "")}`
  ).then(({ getPlatformProxy }) =>
    getPlatformProxy({
      environment: process.env.CLOUDFLARE_ENV,
      remoteBindings: isProduction,
    } satisfies GetPlatformProxyOptions),
  );
}
