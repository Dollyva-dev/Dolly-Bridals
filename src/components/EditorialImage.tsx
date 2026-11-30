"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

interface EditorialImageProps extends ImageProps {
  fallbackLabel?: string;
}

export default function EditorialImage({
  fallbackLabel,
  className = "",
  alt,
  ...props
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#EAE0D2] flex flex-col items-center justify-center p-6 text-center select-none"
      >
        <span className="font-serif italic text-lg text-[#6E5E56]/80">
          Dolly Bridals
        </span>
        {fallbackLabel && (
          <span className="mt-1.5 text-[10px] tracking-[0.18em] uppercase text-[#6E5E56]/70 max-w-[180px]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      onError={() => setHasError(true)}
      className={`bg-[#EAE0D2] object-cover ${className}`}
    />
  );
}
