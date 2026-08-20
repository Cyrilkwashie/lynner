import Link from "next/link";
import { siteConfig } from "@/data/content";

export function SiteFooter() {
  return (
    <footer
      className="border-t border-[#0a0a0a]/8 bg-[#fafafa] px-6 py-12 md:px-10 md:py-16"
      role="contentinfo"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-2xl font-semibold tracking-[-0.03em] text-[#0a0a0a]">
            {siteConfig.name.toLowerCase().replace(/\s+/g, "")}.
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-3 inline-block text-sm font-medium text-[#737373] transition-opacity hover:opacity-70"
          >
            {siteConfig.email}
          </a>
        </div>

        <div className="flex flex-wrap gap-6">
          <Link href="/works" className="nav-link text-[#0a0a0a]">
            Work
          </Link>
          <Link href="/gallery" className="nav-link text-[#0a0a0a]">
            Gallery
          </Link>
          <Link href="/about" className="nav-link text-[#0a0a0a]">
            About
          </Link>
          <Link href="/contact" className="nav-link text-[#0a0a0a]">
            Contact
          </Link>
          {siteConfig.socials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link text-[#0a0a0a]"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
