"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export const DEFAULT_PROPERTY_IMAGE_URL =
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1600&q=70";

export function getPropertyImageUrl(propertyId: number) {
  return `${DEFAULT_PROPERTY_IMAGE_URL}&sig=${propertyId}`;
}

export function PropertyImage({
  propertyId,
  alt,
  className,
}: {
  propertyId: number;
  alt: string;
  className?: string;
}) {
  const initialSrc = useMemo(() => getPropertyImageUrl(propertyId), [propertyId]);
  const [src, setSrc] = useState(initialSrc);

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      className={cn(
        "h-full w-full object-cover",
        "will-change-transform transition duration-300 group-hover:scale-[1.03]",
        className,
      )}
      onError={() => {
        if (src !== DEFAULT_PROPERTY_IMAGE_URL) setSrc(DEFAULT_PROPERTY_IMAGE_URL);
      }}
    />
  );
}
