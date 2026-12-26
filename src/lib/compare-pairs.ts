// Fixed comparison pages, /compare/<a>-vs-<b>: pairs of Fenza system families that people weigh up
// against each other. Each page shows the same indicative data as the two system pages (no new facts)
// and links the Journal guide on the topic. Light file: the routes and the main script import it.
//
// ADDING A PAIR: one entry below (title 43 characters or less, no "&"). Route, sitemap and links follow.

export interface ComparePair {
  a: string; // system slug (lib/systems.ts)
  b: string;
  /** Page title and h1. */
  title: string;
  /** Journal guides on the topic (slugs), shown as further reading. */
  guides: { slug: string; label: string }[];
}

export const COMPARE_PAIRS: ComparePair[] = [
  {
    a: "curtain-wall",
    b: "structural-glazing",
    title: "Curtain Wall vs Structural Glazing",
    guides: [
      { slug: "structural-glazing-explained", label: "Structural glazing: how glass is held without a visible frame" },
      { slug: "window-wall-or-curtain-wall", label: "Window wall or curtain wall: which suits the building" },
    ],
  },
  {
    a: "structural-glazing",
    b: "spider-glazing",
    title: "Structural vs Spider Glazing",
    guides: [{ slug: "spider-glazing-and-glass-fins", label: "Spider glazing and glass fins: how point-fixed glass works" }],
  },
  {
    a: "casement-windows",
    b: "sliding-windows-doors",
    title: "Casement vs Sliding Windows",
    guides: [{ slug: "casement-or-sliding-windows", label: "Casement or sliding windows: how to choose" }],
  },
  {
    a: "sliding-windows-doors",
    b: "slide-and-fold-doors",
    title: "Sliding vs Slide and Fold Doors",
    guides: [{ slug: "slide-and-fold-doors-what-to-check", label: "Slide-and-fold doors: what to check before you specify" }],
  },
  {
    a: "slide-and-fold-doors",
    b: "frameless-glass-doors",
    title: "Slide and Fold vs Frameless Glass Doors",
    guides: [
      { slug: "frameless-glass-doors-hardware-floor-and-header", label: "Frameless glass doors: hardware, floor and header" },
    ],
  },
  {
    a: "cladding",
    b: "rain-screen-facade",
    title: "Metal Cladding vs Rain-Screen Facade",
    guides: [{ slug: "rain-screen-cladding-the-gap", label: "Rain-screen cladding: why the gap behind the panel matters" }],
  },
  {
    a: "skylights",
    b: "pergolas",
    title: "Skylights vs Pergolas",
    guides: [
      { slug: "pergolas-and-glass-canopies-weather-and-drainage", label: "Pergolas and glass canopies: weather and drainage" },
      { slug: "skylight-design-and-drainage", label: "Skylight design: daylight, heat and drainage" },
    ],
  },
];

export const pairPath = (p: ComparePair) => `/compare/${p.a}-vs-${p.b}`;
export const getComparePaths = (): string[] => COMPARE_PAIRS.map(pairPath);
export const getPair = (key: string | undefined) => COMPARE_PAIRS.find((p) => `${p.a}-vs-${p.b}` === key);
export const pairsFor = (slug: string) => COMPARE_PAIRS.filter((p) => p.a === slug || p.b === slug);
