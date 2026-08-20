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

function isNavActive(pathname: string, href: string) {
  return (
    pathname === href ||
    (href === "/works" && pathname.startsWith("/works")) ||
    (href === "/gallery" && pathname.startsWith("/gallery"))
  );
}

export function Navigation() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">(
    pathname === "/" ? "dark" : "light"
  );
  const [menuOpen, setMenuOpen] = useState(false);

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

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isDark = theme === "dark";
  const lineColor = menuOpen || isDark ? "bg-white" : "bg-[#0a0a0a]";

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-500 ${
          menuOpen
            ? "border-transparent bg-transparent"
            : isDark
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
            theme={menuOpen || isDark ? "dark" : "light"}
            className="relative z-[70] h-9 w-[108px] md:h-10 md:w-[120px] [&_img]:!h-full [&_img]:!w-full [&_img]:object-contain [&_img]:object-left"
          />

          <div className="flex items-center gap-3 sm:gap-8">
            <ul className="hidden items-center gap-6 sm:flex md:gap-9">
              {navItems.map((item) => {
                const isActive = isNavActive(pathname, item.href);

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
              className={`hidden sm:inline-flex ${
                isDark
                  ? "shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0a0a0a] transition-transform duration-300 hover:scale-105"
                  : "btn-primary shrink-0"
              }`}
            >
              Book now
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="relative z-[70] flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-1.5 sm:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              <span
                className={`block h-px w-6 origin-center transition-all duration-300 ${lineColor} ${
                  menuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-6 transition-all duration-300 ${lineColor} ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-px w-6 origin-center transition-all duration-300 ${lineColor} ${
                  menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-nav"
        className={`fixed inset-0 z-[60] bg-[#0a0a0a]/98 transition-opacity duration-300 sm:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex h-full flex-col px-6 pt-28 pb-10">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = isNavActive(pathname, item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-3 text-3xl font-semibold tracking-[-0.03em] transition-opacity ${
                      isActive ? "text-white" : "text-white/60 hover:text-white"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-auto border-t border-white/10 pt-8">
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a0a]"
            >
              Book now
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
