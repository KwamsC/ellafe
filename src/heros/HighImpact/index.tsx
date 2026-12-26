"use client";
import { useHeaderTheme } from "@/providers/HeaderTheme";
import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Page } from "@/payload-types";
import { CMSLink } from "@/components/Link";
import { Media } from "@/components/Media";
import RichText from "@/components/RichText";

export const HighImpactHero: React.FC<Page["hero"]> = ({
  links,
  media,
  richText,
}) => {
  const { setHeaderTheme } = useHeaderTheme();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setHeaderTheme("dark");
  });

  return (
    <div
      className="hero-high-impact relative isolate -mt-22 flex min-h-[88vh] items-end overflow-hidden bg-night text-paper md:min-h-screen"
      data-theme="dark"
    >
      <div className="absolute inset-0 z-0">
        {media && typeof media === "object" && (
          <Media
            resource={media}
            fill
            preview
            priority
            size="100vw"
            videoClassName="absolute inset-0 h-full w-full object-cover"
            imgClassName="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-night/70 via-night/45 to-night/40" />
      </div>

      <div className="relative z-10 container flex w-full flex-col items-start gap-8 pb-16 pt-32 md:pb-24">
        <motion.div
          className="max-w-xl"
          initial={false}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeOut" }}
        >
          {richText && (
            <RichText
              className="text-paper [&_h1]:mb-5 [&_h1]:font-display [&_h1]:text-[40px] [&_h1]:leading-[1.1] md:[&_h1]:text-[64px] [&_p]:max-w-md [&_p]:font-sans [&_p]:text-base [&_p]:leading-7 [&_p]:text-paper/90"
              data={richText}
              enableGutter={false}
              enableProse={false}
            />
          )}
        </motion.div>

        {Array.isArray(links) && links.length > 0 && (
          <motion.ul
            className="flex flex-wrap gap-4"
            initial={false}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : 0.15,
            }}
          >
            {links.map(({ link }, i) => (
              <li key={i}>
                <CMSLink size="lg" {...link} />
              </li>
            ))}
          </motion.ul>
        )}
      </div>
    </div>
  );
};
