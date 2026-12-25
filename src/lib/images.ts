export const siteImages = {
  heroDowntown: {
    src: "/images/hero-downtown-winter-garden.jpg",
    alt: "Downtown Winter Garden Plant Street clock tower and brick pavers at golden hour",
  },
  driveway: {
    src: "/images/service-driveway-pavers.jpg",
    alt: "Herringbone brick paver driveway at a West Orange County home",
  },
  poolDeck: {
    src: "/images/service-pool-deck-pavers.jpg",
    alt: "Travertine pool deck and screened lanai",
  },
  patioLanai: {
    src: "/images/service-patio-lanai-pavers.jpg",
    alt: "Backyard brick paver patio and fire pit at dusk",
  },
  sealing: {
    src: "/images/service-paver-sealing.jpg",
    alt: "Freshly sealed interlocking brick paver walkway",
  },
  walkway: {
    src: "/images/gallery-walkway-pavers.jpg",
    alt: "Curved front walkway and entryway brick pavers",
  },
  outdoorKitchen: {
    src: "/images/gallery-outdoor-kitchen-pavers.jpg",
    alt: "Outdoor kitchen and pergola paver patio",
  },
} as const;

export const galleryFilters = [
  { id: "all", label: "All styles" },
  { id: "driveway", label: "Driveways" },
  { id: "pool", label: "Pool decks" },
  { id: "walkway", label: "Walkways" },
  { id: "patio", label: "Patios" },
  { id: "seal", label: "Sealing" },
] as const;

export type GalleryFilterId = (typeof galleryFilters)[number]["id"];

export const galleryProjects = [
  {
    id: "driveway",
    filter: "driveway",
    title: "Driveway Pavers",
    caption: "Herringbone brick driveway",
    image: siteImages.driveway,
    objectPosition: "center 72%",
  },
  {
    id: "pool",
    filter: "pool",
    title: "Travertine Pool Deck",
    caption: "Travertine pool deck and screened lanai",
    image: siteImages.poolDeck,
    objectPosition: "center 58%",
  },
  {
    id: "walkway",
    filter: "walkway",
    title: "Curved Front Walkway",
    caption: "Curved brick walkway and entry",
    image: siteImages.walkway,
    objectPosition: "center 68%",
  },
  {
    id: "patio",
    filter: "patio",
    title: "Backyard Fire-Pit Patio",
    caption: "Brick patio with a fire pit at dusk",
    image: siteImages.patioLanai,
    objectPosition: "58% 82%",
  },
  {
    id: "kitchen",
    filter: "patio",
    title: "Outdoor Kitchen & Pergola",
    caption: "Paver patio with outdoor kitchen and pergola",
    image: siteImages.outdoorKitchen,
    objectPosition: "center 62%",
  },
  {
    id: "seal",
    filter: "seal",
    title: "Freshly Sealed Brick Pavers",
    caption: "Sealed interlocking brick walkway",
    image: siteImages.sealing,
    objectPosition: "center 70%",
  },
] as const;
