"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoLink } from "@/components/Logo";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/works", label: "Work" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">(
    pathname === "/" ? "dark" : "light"
  );

  useEffect(() => {
    if (pathname !== "/") {
      setTheme("light");
      return;
    }

    const sections = document.querySelectorAll("[data-nav-theme]");
    if (!sections.length) {
      setTheme("dark");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const next = visible.target.getAttribute("data-nav-theme");
          if (next === "light" || next === "dark") setTheme(next);
        }
      },
      { threshold: [0.12, 0.35, 0.6], rootMargin: "-72px 0px -45% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const isDark = theme === "dark";

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-500 ${
        isDark
          ? "border-transparent bg-transparent"
          : "border-b border-[#0a0a0a]/6 bg-white/80 backdrop-blur-md"
      }`}
      role="banner"
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 sm:px-10"
        aria-label="Main navigation"
      >
        <LogoLink
          variant="nav"
          theme={isDark ? "dark" : "light"}
          className="h-9 w-[108px] md:h-10 md:w-[120px] [&_img]:!h-full [&_img]:!w-full [&_img]:object-contain [&_img]:object-left"
        />

        <div className="flex items-center gap-5 md:gap-8">
          <ul className="hidden items-center gap-6 sm:flex md:gap-9">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href === "/works" && pathname.startsWith("/works")) ||
                (item.href === "/gallery" && pathname.startsWith("/gallery"));

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`group relative text-sm font-medium transition-opacity ${
                      isDark ? "text-white/90" : "text-[#0a0a0a]"
                    } ${isActive ? "opacity-100" : "opacity-70 hover:opacity-100"}`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                        isDark ? "bg-white" : "bg-[#0a0a0a]"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/contact"
            className={
              isDark
                ? "shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-transform duration-300 hover:scale-105"
                : "btn-primary shrink-0"
            }
          >
            Book now
          </Link>
        </div>
      </nav>
    </header>
  );
}
