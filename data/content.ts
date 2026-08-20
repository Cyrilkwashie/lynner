export type MediaItem = {
  type: "image" | "video";
  src: string;
  poster?: string;
  position?: string;
  alt?: string;
};

/** All site photography — replace files in /public/images/ to update everywhere */
export const images = {
  portrait: "/images/akosua-01.png",
  poolside: "/images/akosua-02.png",
  editorial: "/images/akosua-03.png",
} as const;

export const siteConfig = {
  name: "Akosua Lynner",
  tagline: "Model · Actor · Creative",
  logo: "/images/logo.png",
  logoOnDark: "/images/logo2.png",
  location: "Accra, Ghana",
  locationShort: "Accra · Ghana",
  availability: "Available worldwide",
  email: "bookings@akosualynner.com",
  instagram: "https://instagram.com/akosualynner",
  instagramHandle: "@akosualynner",
  socials: [
    {
      id: "instagram",
      label: "Instagram",
      handle: "@akosualynner",
      href: "https://instagram.com/akosualynner",
    },
    {
      id: "tiktok",
      label: "TikTok",
      handle: "@akosualynner",
      href: "https://tiktok.com/@akosualynner",
    },
    {
      id: "snapchat",
      label: "Snapchat",
      handle: "@akosualynner",
      href: "https://snapchat.com/add/akosualynner",
    },
  ],
  agency: {
    name: "Elite Model Accra",
    url: "https://example.com",
  },
  bio: "Akosua Lynner is a Ghanaian model and creative based in Accra, working internationally across editorial, runway, and campaign. Her work draws from West African heritage and contemporary fashion — quiet intensity, sculptural presence, and an editorial eye shaped between Accra, London, and Paris.",
  stats: {
    height: "5'11\" / 180cm",
    eyes: "Dark Brown",
    hair: "Natural Black",
    shoe: "EU 40 / US 9",
    location: "Accra, Ghana",
    agency: "Elite Model Accra",
  },
};

export const aboutPage = {
  image: images.portrait,
  position: "center 12%",
  alt: "Akosua Lynner — portrait",
};

export type CollectionMediaItem = MediaItem & {
  layout?: "full" | "portrait" | "wide";
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  photographer: string;
  creativeDirector: string;
  location: string;
  description: string;
  cover: string;
  coverPosition?: string;
  coverMedia?: MediaItem;
  media: CollectionMediaItem[];
  accentColor?: string;
  aspect?: "portrait" | "landscape" | "square";
};

export const projects: Project[] = [
  {
    id: "01",
    slug: "black-star",
    title: "Black Star",
    category: "Campaign",
    year: "2026",
    photographer: "Studio 04",
    creativeDirector: "Independent",
    location: "Accra",
    description:
      "A campaign rooted in Ghanaian identity — sculptural silhouettes, warm light, and quiet power on set in Accra.",
    cover: images.portrait,
    coverPosition: "center 15%",
    accentColor: "#00BFFF",
    media: [
      {
        type: "video",
        src: "/videos/hero.mp4",
        poster: images.portrait,
        position: "center center",
        alt: "Black Star — campaign film",
        layout: "wide",
      },
      {
        type: "image",
        src: images.portrait,
        position: "center 15%",
        alt: "Black Star — portrait",
        layout: "portrait",
      },
      {
        type: "image",
        src: images.poolside,
        position: "center 20%",
        alt: "Black Star — detail",
        layout: "portrait",
      },
    ],
    aspect: "portrait",
  },
  {
    id: "02",
    slug: "night-pool",
    title: "Night Pool",
    category: "Editorial",
    year: "2026",
    photographer: "Alex Morgan",
    creativeDirector: "Atelier North",
    location: "Accra",
    description:
      "Evening light on water — an editorial study in reflection, movement, and the space between poses.",
    cover: images.poolside,
    coverPosition: "center 20%",
    accentColor: "#fd5c63",
    media: [
      {
        type: "image",
        src: images.poolside,
        position: "center 20%",
        alt: "Night Pool — editorial",
        layout: "full",
      },
      {
        type: "image",
        src: images.editorial,
        position: "center 25%",
        alt: "Night Pool — portrait",
        layout: "portrait",
      },
      {
        type: "image",
        src: images.portrait,
        position: "center 30%",
        alt: "Night Pool — frame",
        layout: "portrait",
      },
    ],
    aspect: "portrait",
  },
  {
    id: "03",
    slug: "akosua",
    title: "Akosua",
    category: "Portrait",
    year: "2026",
    photographer: "James Okonkwo",
    creativeDirector: "Independent",
    location: "Accra",
    description:
      "An intimate portrait series — stillness, direct gaze, and the architecture of the face in natural light.",
    cover: images.editorial,
    coverPosition: "center 25%",
    accentColor: "#00BFFF",
    media: [
      {
        type: "image",
        src: images.editorial,
        position: "center 25%",
        alt: "Akosua — portrait",
        layout: "full",
      },
      {
        type: "image",
        src: images.portrait,
        position: "center 15%",
        alt: "Akosua — close frame",
        layout: "portrait",
      },
    ],
    aspect: "portrait",
  },
  {
    id: "04",
    slug: "independence",
    title: "Independence",
    category: "Editorial",
    year: "2026",
    photographer: "Sienna Cole",
    creativeDirector: "Studio 04",
    location: "Accra",
    description:
      "Editorial frames shaped by heritage and modern form — strength held lightly, presence without performance.",
    cover: images.portrait,
    coverPosition: "center 35%",
    accentColor: "#fd5c63",
    media: [
      {
        type: "image",
        src: images.portrait,
        position: "center 35%",
        alt: "Independence — editorial",
        layout: "full",
      },
      {
        type: "image",
        src: images.editorial,
        position: "center 25%",
        alt: "Independence — portrait",
        layout: "portrait",
      },
      {
        type: "image",
        src: images.poolside,
        position: "center 20%",
        alt: "Independence — detail",
        layout: "portrait",
      },
    ],
    aspect: "portrait",
  },
  {
    id: "05",
    slug: "after-dark",
    title: "After Dark",
    category: "Beauty",
    year: "2025",
    photographer: "Marco Velez",
    creativeDirector: "Form Studio",
    location: "Accra",
    description:
      "Beauty frames after dusk — skin, shadow, and the glow of a set that never fully sleeps.",
    cover: images.poolside,
    coverPosition: "center 30%",
    accentColor: "#00BFFF",
    media: [
      {
        type: "image",
        src: images.poolside,
        position: "center 30%",
        alt: "After Dark — beauty",
        layout: "full",
      },
      {
        type: "image",
        src: images.portrait,
        position: "center 20%",
        alt: "After Dark — portrait",
        layout: "portrait",
      },
    ],
    aspect: "portrait",
  },
];

/** Hero — drop video at media.src when ready (e.g. /videos/hero.mp4) */
export const heroContent = {
  media: {
    type: "video" as const,
    src: "/videos/hero.mp4",
    poster: images.poolside,
    position: "center center",
    alt: "Akosua Lynner — campaign",
  },
  season: "Spring / Summer",
  year: "2026",
};

export const homeHero = {
  lead: "Presence, seen through",
  emphasis: "a different light.",
};

export const selectedCredits = {
  label: "Selected work",
  items: projects.map((p) => p.title),
};

export const recentWorkIntro = {
  label: "Portfolio",
  headline: "Selected work",
  body: "Campaigns, editorials, portraits, and beauty — recent frames from Accra and abroad.",
  cta: "See all work",
  ctaHref: "/works",
};

export const worksPageIntro = {
  label: "Portfolio",
  headline: "Selected work",
  body: "Campaigns, editorials, portraits, and beauty — recent frames from Accra and abroad.",
};

export const modelProfileSection = {
  label: "Profile",
  headline: "Sculptural presence. Editorial instinct.",
  body: "Ghanaian model and creative based in Accra — working across campaign, runway, and editorial with quiet intensity and a camera-ready stillness shaped between Accra, London, and Paris.",
  stats: [
    { value: "5'11\" / 180cm", label: "Height" },
    { value: "Accra · Global", label: "Based" },
    { value: "Campaign · Editorial · Runway", label: "Focus" },
  ],
};

export const homeCta = {
  headline: "Available for bookings worldwide",
  body: "Campaign, editorial, runway, and portrait — reach out with dates, location, and creative direction.",
  email: siteConfig.email,
  secondaryCta: "View portfolio",
  secondaryHref: "/works",
};

export const editorialStatement = {
  headline: "The art of presence.",
  body: "Every frame begins with intention — about who you are, what the light reveals, and how stillness becomes story. Akosua works across editorial, campaign, and runway, where West African heritage meets contemporary fashion.",
  cta: "About Akosua",
  ctaHref: "/about",
};

export const collectionsIntro = {
  label: "Portfolio",
  headline: "Collections",
  body: "Campaign, editorial, portrait, and beauty — distinct bodies of work shaped by light, movement, and the quiet intensity of each frame.",
  cta: "View All Collections",
  ctaHref: "/work",
};

export const processSteps = [
  {
    id: "01",
    title: "Brief",
    body: "It starts with intention — exploring mood, movement, and the story before a single frame is captured. Every detail is considered.",
    image: images.portrait,
    position: "center 15%",
  },
  {
    id: "02",
    title: "Session",
    body: "On set, presence is the craft. Light, posture, and breath guide the frame — the body leads, the lens follows.",
    image: images.poolside,
    position: "center 20%",
  },
  {
    id: "03",
    title: "Editorial",
    body: "Each image refined until it holds on its own — campaign-ready, editorial-sharp, and ready to meet its audience.",
    image: images.editorial,
    position: "center 25%",
  },
] as const;

export type GalleryBentoItem = MediaItem & {
  id: string;
  /** Column span on 12-col desktop grid */
  col: number;
  /** Row span on desktop grid */
  row: number;
  /** Column span on 2-col mobile grid */
  colSm?: number;
  /** Row span on mobile grid */
  rowSm?: number;
};

/** Bento gallery — 20 mixed frames */
export const galleryPage = {
  label: "Gallery",
  headline: "Frames & motion.",
};

export const galleryItems: GalleryBentoItem[] = [
  {
    id: "g-01",
    type: "video",
    src: "/videos/hero.mp4",
    poster: images.portrait,
    position: "center center",
    alt: "Campaign film — Black Star",
    col: 8,
    row: 3,
    colSm: 2,
    rowSm: 2,
  },
  {
    id: "g-02",
    type: "image",
    src: images.portrait,
    position: "center 12%",
    alt: "Campaign portrait",
    col: 4,
    row: 3,
    colSm: 1,
    rowSm: 2,
  },
  {
    id: "g-03",
    type: "image",
    src: images.poolside,
    position: "center 18%",
    alt: "Night pool editorial",
    col: 4,
    row: 2,
  },
  {
    id: "g-04",
    type: "image",
    src: images.editorial,
    position: "center 22%",
    alt: "Editorial portrait",
    col: 4,
    row: 2,
  },
  {
    id: "g-05",
    type: "image",
    src: images.portrait,
    position: "center 28%",
    alt: "Detail frame",
    col: 4,
    row: 2,
  },
  {
    id: "g-06",
    type: "image",
    src: images.editorial,
    position: "center 30%",
    alt: "Beauty portrait",
    col: 6,
    row: 2,
    colSm: 2,
    rowSm: 1,
  },
  {
    id: "g-07",
    type: "image",
    src: images.poolside,
    position: "center 35%",
    alt: "Poolside frame",
    col: 6,
    row: 2,
    colSm: 2,
    rowSm: 1,
  },
  {
    id: "g-08",
    type: "image",
    src: images.portrait,
    position: "center 40%",
    alt: "Close portrait",
    col: 3,
    row: 2,
  },
  {
    id: "g-09",
    type: "image",
    src: images.poolside,
    position: "center 15%",
    alt: "Evening light",
    col: 3,
    row: 2,
  },
  {
    id: "g-10",
    type: "image",
    src: images.editorial,
    position: "center 20%",
    alt: "Editorial gaze",
    col: 3,
    row: 2,
  },
  {
    id: "g-11",
    type: "image",
    src: images.portrait,
    position: "center 25%",
    alt: "Studio frame",
    col: 3,
    row: 2,
  },
  {
    id: "g-12",
    type: "video",
    src: "/videos/hero.mp4",
    poster: images.poolside,
    position: "center 25%",
    alt: "Behind the scenes",
    col: 7,
    row: 3,
    colSm: 2,
    rowSm: 2,
  },
  {
    id: "g-13",
    type: "image",
    src: images.editorial,
    position: "center 18%",
    alt: "Portrait study",
    col: 5,
    row: 3,
    colSm: 1,
    rowSm: 2,
  },
  {
    id: "g-14",
    type: "image",
    src: images.poolside,
    position: "center 22%",
    alt: "Reflection",
    col: 4,
    row: 2,
  },
  {
    id: "g-15",
    type: "image",
    src: images.portrait,
    position: "center 32%",
    alt: "Campaign detail",
    col: 4,
    row: 2,
  },
  {
    id: "g-16",
    type: "image",
    src: images.editorial,
    position: "center 28%",
    alt: "Editorial still",
    col: 4,
    row: 2,
  },
  {
    id: "g-17",
    type: "image",
    src: images.poolside,
    position: "center 30%",
    alt: "Water light",
    col: 5,
    row: 2,
    colSm: 2,
    rowSm: 1,
  },
  {
    id: "g-18",
    type: "image",
    src: images.portrait,
    position: "center 15%",
    alt: "Profile frame",
    col: 3,
    row: 2,
  },
  {
    id: "g-19",
    type: "video",
    src: "/videos/hero.mp4",
    poster: images.editorial,
    position: "center 20%",
    alt: "Motion study",
    col: 4,
    row: 2,
  },
  {
    id: "g-20",
    type: "image",
    src: images.editorial,
    position: "center 35%",
    alt: "Final frame",
    col: 8,
    row: 2,
    colSm: 2,
    rowSm: 1,
  },
];

/** Homepage editorial collage */
export const homeEditorial = {
  primary: {
    type: "image" as const,
    src: images.portrait,
    position: "center 15%",
    alt: "Akosua Lynner — Black Star campaign",
  },
  accent: {
    type: "image" as const,
    src: images.editorial,
    position: "center 30%",
    alt: "Akosua Lynner — editorial portrait",
  },
  clip: {
    type: "image" as const,
    src: images.poolside,
    position: "center 20%",
    alt: "Akosua Lynner — night editorial",
  },
};

/** Floating campaign card positions — criss-cross constellation */
export const campaignFloatLayout = [
  {
    projectIndex: 0,
    left: "4%",
    top: "52%",
    width: 200,
    height: 275,
    rotate: -7,
    z: 3,
    driftX: 110,
    driftY: -130,
    floatDuration: 4.4,
    floatX: 6,
  },
  {
    projectIndex: 1,
    left: "58%",
    top: "6%",
    width: 240,
    height: 310,
    rotate: 5,
    z: 5,
    driftX: -120,
    driftY: -100,
    floatDuration: 5.2,
    floatX: -5,
  },
  {
    projectIndex: 2,
    left: "34%",
    top: "36%",
    width: 215,
    height: 290,
    rotate: -2,
    z: 6,
    driftX: 85,
    driftY: 115,
    floatDuration: 3.9,
    floatX: 4,
  },
  {
    projectIndex: 3,
    left: "10%",
    top: "8%",
    width: 185,
    height: 255,
    rotate: 6,
    z: 2,
    driftX: 95,
    driftY: 105,
    floatDuration: 4.8,
    floatX: -4,
  },
  {
    projectIndex: 4,
    left: "62%",
    top: "48%",
    width: 225,
    height: 300,
    rotate: -5,
    z: 4,
    driftX: -105,
    driftY: -115,
    floatDuration: 4.1,
    floatX: 5,
  },
];

export const homeGallery: (MediaItem & { id: string; label?: string })[] = [];

export const editorialSpreads = [
  {
    id: "spread-01",
    image: images.portrait,
    position: "center 15%" as const,
    caption: "Presence is not performed. It is held.",
    align: "left" as const,
  },
  {
    id: "spread-02",
    image: images.poolside,
    position: "center 20%" as const,
    caption: "Between light and shadow, form becomes language.",
    align: "right" as const,
  },
];

export const horizontalGalleryItems = [
  {
    id: "h-01",
    title: "Campaign 01",
    subtitle: "Black Star",
    image: images.portrait,
    width: 340,
    height: 460,
    position: "center 15%",
  },
  {
    id: "h-02",
    title: "Editorial 02",
    subtitle: "Night Pool",
    image: images.poolside,
    width: 380,
    height: 500,
    position: "center 20%",
  },
  {
    id: "h-03",
    title: "Portrait 03",
    subtitle: "Akosua",
    image: images.editorial,
    width: 320,
    height: 440,
    position: "center 25%",
  },
];

export const portraitMoment = {
  image: images.editorial,
  position: "center 25%",
};

export const motionSection = {
  image: images.poolside,
  position: "center 20%",
  label: "Motion",
  text: "Movement as narrative — each frame a deliberate pause in the story.",
};
