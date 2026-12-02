// components/icon-tiles.tsx
import { Clapperboard, Globe, Mail, Search } from "lucide-react";
import { SiGithub, SiX, SiYoutube } from "@icons-pack/react-simple-icons";

type TileSize = "sm" | "md";

const sizeClasses: Record<TileSize, string> = {
  sm: "size-9 rounded-lg",
  md: "size-11 rounded-xl",
};

/** The rounded icon square used for card headers, contact tiles, and format rows. */
export function IconTile({
  children,
  size = "md",
  className = "",
}: {
  children: React.ReactNode;
  size?: TileSize;
  className?: string;
}) {
  return (
    <span
      className={`grid shrink-0 place-items-center border border-primary/30 bg-primary/10 text-primary ${sizeClasses[size]} ${className}`}
    >
      {children}
    </span>
  );
}

export const GitHubTile = ({ size = "sm" }: { size?: TileSize }) => (
  <span
    className={`grid shrink-0 place-items-center border border-border bg-card text-foreground ${sizeClasses[size]}`}
  >
    <SiGithub className={size === "sm" ? "size-4" : "size-5"} color="currentColor" />
  </span>
);

export const XTile = ({ size = "sm" }: { size?: TileSize }) => (
  <span
    className={`grid shrink-0 place-items-center border border-white/15 bg-black text-white ${sizeClasses[size]}`}
  >
    <SiX className={size === "sm" ? "size-4" : "size-5"} color="currentColor" />
  </span>
);

// LinkedIn's logo isn't in the simple-icons package, so this is a plain "in" tile.
export const LinkedInTile = ({ size = "sm" }: { size?: TileSize }) => (
  <span
    className={`grid shrink-0 place-items-center bg-[#0A66C2] font-extrabold leading-none text-white ${
      size === "sm" ? "size-9 rounded-lg text-sm" : "size-11 rounded-xl text-lg"
    }`}
  >
    in
  </span>
);

export const YouTubeTile = ({ size = "sm" }: { size?: TileSize }) => (
  <span
    className={`grid shrink-0 place-items-center border border-[#FF0000]/25 bg-[#FF0000]/10 ${sizeClasses[size]}`}
  >
    <SiYoutube className={size === "sm" ? "size-4" : "size-6"} color="#FF0000" />
  </span>
);

export const EmailTile = ({ size = "sm" }: { size?: TileSize }) => (
  <IconTile size={size}>
    <Mail className={size === "sm" ? "size-4" : "size-5"} />
  </IconTile>
);

export const WebsiteTile = ({ size = "sm" }: { size?: TileSize }) => (
  <IconTile size={size}>
    <Globe className={size === "sm" ? "size-4" : "size-5"} />
  </IconTile>
);

export const VideoTile = ({ size = "md" }: { size?: TileSize }) => (
  <span
    className={`grid shrink-0 place-items-center bg-violet-500 text-white ${sizeClasses[size]}`}
  >
    <Clapperboard className="size-5" />
  </span>
);

export const SeoTile = ({ size = "md" }: { size?: TileSize }) => (
  <span
    className={`grid shrink-0 place-items-center bg-emerald-500/10 text-emerald-500 ${sizeClasses[size]}`}
  >
    <Search className="size-5" />
  </span>
);