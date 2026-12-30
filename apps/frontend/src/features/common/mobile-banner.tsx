"use client";

import { DesktopIcon, XIcon } from "@phosphor-icons/react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

const desktopFirstSlugs = new Set(["pacman", "flappy-bird"]);

export const MobileBanner = () => {
  const isMobile = useIsMobile();
  const { slug } = useParams<{ slug?: string }>();
  const [dismissedSlug, setDismissedSlug] = useState<string | null>(null);

  const hasDesktopSlug =
    slug !== undefined && slug.length > 0 && desktopFirstSlugs.has(slug);

  if (!isMobile || !hasDesktopSlug || dismissedSlug === slug) {
    return null;
  }

  return (
    <div className="border-border bg-secondary/50 text-foreground flex items-center justify-between gap-3 border-b px-3 py-2 text-xs">
      <div className="flex min-w-0 items-center gap-2">
        <DesktopIcon className="text-muted-foreground size-4 shrink-0" />
        <p className="truncate">
          Best played with a keyboard on a larger screen.
        </p>
      </div>
      <button
        type="button"
        onClick={() => {
          setDismissedSlug(slug);
        }}
        aria-label="Dismiss desktop recommendation"
        className="text-muted-foreground hover:text-foreground shrink-0 p-0.5 transition-colors"
      >
        <XIcon className="size-3.5" />
      </button>
    </div>
  );
};
