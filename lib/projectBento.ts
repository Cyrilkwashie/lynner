import type {
  CollectionMediaItem,
  GalleryBentoItem,
  Project,
} from "@/data/content";

const BENTO_LAYOUTS = [
  { col: 8, row: 3, colSm: 2, rowSm: 2 },
  { col: 4, row: 3, colSm: 1, rowSm: 2 },
  { col: 4, row: 2 },
  { col: 4, row: 2 },
  { col: 4, row: 2 },
  { col: 6, row: 2, colSm: 2, rowSm: 1 },
  { col: 6, row: 2, colSm: 2, rowSm: 1 },
  { col: 3, row: 2 },
  { col: 3, row: 2 },
  { col: 3, row: 2 },
  { col: 3, row: 2 },
  { col: 7, row: 3, colSm: 2, rowSm: 2 },
  { col: 5, row: 3, colSm: 1, rowSm: 2 },
  { col: 4, row: 2 },
  { col: 4, row: 2 },
  { col: 4, row: 2 },
  { col: 5, row: 2, colSm: 2, rowSm: 1 },
  { col: 3, row: 2 },
  { col: 4, row: 2 },
  { col: 8, row: 2, colSm: 2, rowSm: 1 },
] as const;

const POSITION_OFFSETS = [
  "center 12%",
  "center 18%",
  "center 22%",
  "center 28%",
  "center 32%",
  "center 20%",
  "center 25%",
  "center 30%",
  "center 15%",
  "center 35%",
];

function projectMediaPool(project: Project): CollectionMediaItem[] {
  const coverItem: CollectionMediaItem = project.coverMedia
    ? { ...project.coverMedia, layout: "full" }
    : {
        type: "image",
        src: project.cover,
        position: project.coverPosition ?? "center center",
        alt: `${project.title} — cover`,
        layout: "full",
      };

  return [coverItem, ...project.media];
}

/** Build a gallery-style bento grid from a project's cover + media. */
export function buildProjectBentoItems(
  project: Project,
  count = 20
): GalleryBentoItem[] {
  const pool = projectMediaPool(project);

  return Array.from({ length: count }, (_, index) => {
    const source = pool[index % pool.length];
    const layout = BENTO_LAYOUTS[index % BENTO_LAYOUTS.length];
    const position =
      source.position ??
      POSITION_OFFSETS[index % POSITION_OFFSETS.length] ??
      "center center";

    return {
      id: `${project.slug}-${index}`,
      type: source.type,
      src: source.src,
      poster: source.poster,
      position,
      alt: source.alt ?? `${project.title} — frame ${index + 1}`,
      col: layout.col,
      row: layout.row,
      colSm: "colSm" in layout ? layout.colSm : undefined,
      rowSm: "rowSm" in layout ? layout.rowSm : undefined,
    };
  });
}
