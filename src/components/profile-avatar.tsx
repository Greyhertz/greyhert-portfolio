// src/components/profile-avatar.tsx
"use client";

import Image from "next/image";
import { useState } from "react";

interface ProfileAvatarProps {
  src?: string;
  name: string;
  initials: string;
}

export function ProfileAvatar({ src, name, initials }: ProfileAvatarProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative shrink-0">
      {/* Subtle yellow ambient halo behind the portrait */}
      <div
        aria-hidden="true"
        className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/50 via-primary/15 to-transparent blur-md print:hidden"
      />

      <div className="relative size-36 overflow-hidden rounded-2xl border border-primary/40 bg-card/80 shadow-xl sm:size-44 md:size-48 print:size-28 print:border-border print:shadow-none">
        {src && !imgError ? (
          <Image
            src={src}
            alt={name}
            fill
            sizes="(min-width: 768px) 192px, (min-width: 640px) 176px, 144px"
            onError={() => setImgError(true)}
            className="object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-primary/15 via-card to-card text-center">
            <span className="font-mono text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              {initials}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground print:hidden">
              Add /avatar.jpg
            </span>
          </div>
        )}
      </div>
    </div>
  );
}