"use client";

import type { StaticImageData } from "next/image";

import { cn } from "@/utilities/ui";
import NextImage from "next/image";
import React from "react";

import type { Props as MediaProps } from "../types";

import { cssVariables } from "@/cssVariables";
import { getImageMediaUrl } from "@/utilities/getMediaUrl";

const { breakpoints } = cssVariables;

// A tiny branded placeholder while the image is loading
const placeholderBlur =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8" fill="#211a14"/></svg>',
  );

export const ImageMedia: React.FC<MediaProps> = (props) => {
  const {
    alt: altFromProps,
    fill,
    height: heightFromProps,
    pictureClassName,
    imgClassName,
    priority,
    resource,
    size: sizeFromProps,
    src: srcFromProps,
    width: widthFromProps,
    loading: loadingFromProps,
  } = props;

  let width: number | undefined;
  let height: number | undefined;
  let alt = altFromProps;
  let src: StaticImageData | string = srcFromProps || "";

  if (!src && resource && typeof resource === "object") {
    const {
      alt: altFromResource,
      height: fullHeight,
      url,
      width: fullWidth,
    } = resource;

    width = widthFromProps || fullWidth!;
    height = heightFromProps || fullHeight!;
    alt = altFromResource || "";

    const cacheTag = resource.updatedAt;

    src = getImageMediaUrl(url, cacheTag);
  }

  const loading = loadingFromProps || (!priority ? "lazy" : undefined);

  // Uploaded files are served by the Worker from R2 at /api/media/file.
  // OpenNext only resolves relative /_next/image URLs from static assets, so those requests 404.
  const isUploadedMedia =
    typeof src === "string" && src.includes("/api/media/file/");

  // NOTE: this is used by the browser to determine which image to download at different screen sizes
  const sizes = sizeFromProps
    ? sizeFromProps
    : fill
      ? "100vw"
      : Object.entries(breakpoints)
          .map(([, value]) => `(max-width: ${value}px) ${value}w`)
          .join(", ");

  return (
    <picture
      className={cn(fill && "relative block h-full w-full", pictureClassName)}
    >
      <NextImage
        alt={alt || ""}
        className={cn(imgClassName)}
        fill={fill}
        height={!fill ? height : undefined}
        placeholder="blur"
        blurDataURL={placeholderBlur}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        quality={100}
        loading={loading}
        sizes={sizes}
        src={src}
        unoptimized={isUploadedMedia}
        width={!fill ? width : undefined}
      />
    </picture>
  );
};
