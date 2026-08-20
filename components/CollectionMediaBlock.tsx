import Image from "next/image";
import type { CollectionMediaItem } from "@/data/content";

function layoutClass(layout: CollectionMediaItem["layout"], type: CollectionMediaItem["type"]) {
  if (type === "video" || layout === "wide") {
    return "aspect-[16/10] md:aspect-[16/9]";
  }
  if (layout === "full") {
    return "aspect-[4/5] md:aspect-[16/11]";
  }
  return "aspect-[3/4] md:aspect-[4/5]";
}

export function CollectionMediaBlock({
  item,
  title,
  index,
  priority = false,
}: {
  item: CollectionMediaItem;
  title: string;
  index: number;
  priority?: boolean;
}) {
  const position = item.position ?? "center center";
  const alt = item.alt ?? `${title} — frame ${index + 1}`;
  const hasVideo = item.type === "video" && item.src.length > 0;

  return (
    <figure
      className={`relative overflow-hidden bg-[#e8e4de] ${layoutClass(item.layout, item.type)}`}
    >
      {hasVideo ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: position }}
          src={item.src}
          poster={item.poster}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          aria-label={alt}
        />
      ) : (
        <Image
          src={item.src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 960px"
          className="object-cover"
          style={{ objectPosition: position }}
        />
      )}
      <figcaption className="sr-only">{alt}</figcaption>
    </figure>
  );
}
