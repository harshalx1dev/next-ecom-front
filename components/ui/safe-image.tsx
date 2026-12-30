"use client";

import Image, { ImageProps } from "next/image";
import { ImageOff } from "lucide-react";
import { useState } from "react";
import { canOptimise } from "@/lib/image-hosts";
import { cn } from "@/lib/utils";

type SafeImageProps = Omit<ImageProps, "src" | "onError"> & {
  src: string;
  /** "none" renders nothing when the image fails, for layers stacked over another image. */
  fallback?: "icon" | "none";
  "data-on"?: boolean;
};

// next/image with a tidy placeholder for a missing, unreachable or unconfigured URL.
export const SafeImage = ({ src, alt, fallback = "icon", className, ...props }: SafeImageProps) => {
  const [failed, setFailed] = useState<string>();
  const unusable = !src || failed === src || (!props.unoptimized && !canOptimise(src));

  if (!unusable) {
    return <Image {...props} src={src} alt={alt} className={className} onError={() => setFailed(src)} />;
  }
  if (fallback === "none") return null;

  return (
    <span
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? props["aria-hidden"] : true}
      data-on={props["data-on"]}
      data-image-fallback=""
      className={cn("grid place-items-center bg-raised text-dim", props.fill && "absolute inset-0", className)}
      style={props.fill ? undefined : { width: Number(props.width), height: Number(props.height) }}
    >
      <ImageOff aria-hidden="true" size={22} strokeWidth={1.5} />
    </span>
  );
};
