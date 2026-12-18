"use client";

import { useState } from "react";
import Image from "next/image";

interface IngredientWipeImageProps {
  primarySrc: string;
  primaryAlt: string;
  alternateSrc: string;
  alternateAlt: string;
  sizes: string;
}

export function IngredientWipeImage({
  primarySrc,
  primaryAlt,
  alternateSrc,
  alternateAlt,
  sizes,
}: IngredientWipeImageProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setRevealed((prev) => !prev)}
      aria-pressed={revealed}
      aria-label={`${primaryAlt}. Select to toggle alternate view.`}
      data-revealed={revealed ? "true" : "false"}
      className="ghani-wipe-trigger group relative block w-full aspect-[16/10] overflow-hidden bg-forest-deep text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
    >
      <Image
        src={primarySrc}
        alt={primaryAlt}
        fill
        quality={90}
        sizes={sizes}
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="ghani-wipe-layer absolute inset-0 z-10 overflow-hidden"
      >
        <Image
          src={alternateSrc}
          alt={alternateAlt}
          fill
          quality={90}
          sizes={sizes}
          className="object-cover object-center"
        />
      </div>
    </button>
  );
}
