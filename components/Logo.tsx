import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/content";

type LogoProps = {
  variant?: "full" | "nav" | "hero";
  theme?: "light" | "dark";
  className?: string;
  priority?: boolean;
};

const dimensions = {
  full: { width: 480, height: 640 },
  nav: { width: 120, height: 48 },
  hero: { width: 220, height: 300 },
};

function logoSrc(theme: "light" | "dark") {
  return theme === "dark" ? siteConfig.logoOnDark : siteConfig.logo;
}

export function Logo({
  variant = "full",
  theme = "dark",
  className = "",
  priority = false,
}: LogoProps) {
  const { width, height } = dimensions[variant];

  return (
    <Image
      src={logoSrc(theme)}
      alt={`${siteConfig.name} — ${siteConfig.tagline}`}
      width={width}
      height={height}
      priority={priority}
      unoptimized
      className={`h-auto w-full bg-transparent object-contain object-left transition-opacity duration-500 ${className}`}
    />
  );
}

export function LogoLink({
  variant = "nav",
  theme = "dark",
  className = "",
}: {
  variant?: "full" | "nav" | "hero";
  theme?: "light" | "dark";
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={`inline-block shrink-0 bg-transparent transition-opacity duration-500 hover:opacity-80 ${className}`}
      aria-label={`${siteConfig.name} — Home`}
    >
      <Logo variant={variant} theme={theme} />
    </Link>
  );
}
