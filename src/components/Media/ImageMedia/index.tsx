"use client";

import type { StaticImageData } from "next/image";

import { cn } from "@/utilities/ui";
import NextImage from "next/image";
import React from "react";

import type { Props as MediaProps } from "../types";

import { cssVariables } from "@/cssVariables";
import { getImageMediaUrl } from "@/utilities/getMediaUrl";

const { breakpoints } = cssVariables;

export const ImageMedia: React.FC<MediaProps> = (props) => {
  const {
    alt: altFromProps,
    fill,
    height: heightFromProps,
    pictureClassName,
    imgClassName,
    preview,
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

  // Resizing would drop the animation of a GIF.
  const unoptimized = typeof src === "string" && /\.gif(\?|$)/i.test(src);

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
      {preview && typeof src === "string" && !unoptimized ? (
        // Under 1 KB, so it arrives well before the photo and is covered by it.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt=""
          aria-hidden
          className={cn(
            "absolute inset-0 h-full w-full scale-110 blur-xl",
            imgClassName,
          )}
          fetchPriority="high"
          src={`/_next/image?url=${encodeURIComponent(src)}&w=32&q=75`}
        />
      ) : null}
      <NextImage
        alt={alt || ""}
        className={cn(imgClassName)}
        fill={fill}
        height={!fill ? height : undefined}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        loading={loading}
        sizes={sizes}
        src={src}
        unoptimized={unoptimized}
        width={!fill ? width : undefined}
      />
    </picture>
  );
};
