import { siteConfig } from "@/data/content";

export function SocialLinks({
  className = "",
  showHandles = true,
}: {
  className?: string;
  showHandles?: boolean;
}) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {siteConfig.socials.map((social) => (
        <li key={social.id}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#0a0a0a]/10 bg-white px-4 py-2.5 text-sm font-medium text-[#0a0a0a] transition-opacity hover:opacity-70"
          >
            <span>{social.label}</span>
            {showHandles ? (
              <span className="text-[#737373]">{social.handle}</span>
            ) : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
