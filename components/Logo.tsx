import Image from "next/image";
import { site } from "@/lib/site";

type LogoProps = {
  variant?: "mark" | "full";
  size?: number;
  priority?: boolean;
  className?: string;
};

export function Logo({
  variant = "mark",
  size = 56,
  priority = false,
  className = "",
}: LogoProps) {
  const src = variant === "full" ? "/logo-full.png" : "/logo.png";
  const width = variant === "full" ? size : Math.round(size * 1.7);

  return (
    <Image
      src={src}
      alt={site.name}
      width={width}
      height={size}
      priority={priority}
      className={`h-auto w-auto object-contain ${className}`}
      style={{ maxHeight: size, width: "auto" }}
    />
  );
}
