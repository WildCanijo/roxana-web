// Every image is a page of Roxana's book (BOOK_2027_RF_in.pdf), rendered
// at two sizes: sm for tiles and cards, lg for the project viewer.
export const sm = (page: number) => `/work/sm/p${String(page).padStart(2, "0")}.jpg`;
export const lg = (page: number) => `/work/lg/p${String(page).padStart(2, "0")}.jpg`;

export type Category = "Branding" | "Digital" | "Editorial" | "Art Direction";

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: Category;
  year?: string;
  roles: string[];
  summary: string;
  goals?: string[];
  credits?: string[];
  cover: number;
  /** CSS object-position for the cover crop. */
  coverPos?: string;
  /** Zooms the cover in on coverPos (uses the large image so it stays sharp). */
  coverZoom?: number;
  /** A separate cover photo that isn't one of the book pages. */
  coverSrc?: string;
  pages: number[];
};

export const PROJECTS: Project[] = [
  {
    id: "azulik-web",
    title: "Azulik",
    subtitle: "Website redesign",
    category: "Digital",
    roles: ["UI/UX", "Web design", "Art direction"],
    summary:
      "A redesign of Azulik's website that strengthens its identity as a universe of hospitality, art and nature, with better usability, visual aesthetics and navigation on every platform.",
    goals: [
      "Clear navigation",
      "Less friction in bookings",
      "A stronger brand story",
      "Visual hierarchy built around the user's experience",
      "Visual storytelling in line with the Azulik universe",
    ],
    cover: 32,
    coverSrc: "/work/covers/azulik.jpg",
    pages: [29, 30, 31, 32],
  },
  {
    id: "country-lakes",
    title: "Country Lakes",
    subtitle: "Brand architecture · Mérida, Yucatán",
    category: "Branding",
    roles: ["Brand identity", "Art direction", "Campaign"],
    summary:
      "A family of identities for a residential development in Mérida. The master brand sits above three sub-brands, Serona, Borus and Ophidia, each with its own glyph, palette and voice, carried through print, merchandise and billboard campaigns.",
    cover: 17,
    coverSrc: "/work/covers/country-lakes.jpg",
    pages: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
  },
  {
    id: "gran-lagarto",
    title: "Gran Lagarto",
    subtitle: "Golf Sanctuary",
    category: "Branding",
    roles: ["Brand identity", "Merchandise", "Art direction"],
    summary:
      "A heritage golf identity with a crocodile emblem, a script-and-serif wordmark and a deep green palette, applied to leather goods, apparel and club life.",
    cover: 21,
    coverSrc: "/work/covers/gran-lagarto.jpg",
    pages: [19, 20, 21, 22],
  },
  {
    id: "mawi",
    title: "Mawi",
    subtitle: "Art & interior design studio",
    category: "Branding",
    roles: ["Logotype", "Brand identity", "Stationery"],
    summary:
      "A fluid, liquid-metal logotype for an art and interior design studio, paired with a warm, crafted image world and a quiet monospaced system for stationery, packaging and web.",
    cover: 6,
    coverPos: "50% 50%",
    pages: [6, 7, 8],
  },
  {
    id: "roth",
    title: "Roth Architecture",
    subtitle: "Web design",
    category: "Digital",
    roles: ["UI/UX", "Web design"],
    summary:
      "A dark, sculptural website for an architecture studio, built around its generative organic structure, with project filters and a menu designed for mobile first.",
    cover: 33,
    coverPos: "50% 50%",
    pages: [33, 34, 35],
  },
  {
    id: "loop",
    title: "Loop",
    subtitle: "Light Festival",
    category: "Branding",
    roles: ["Brand identity", "Out of home", "Print"],
    summary:
      "A vibrating logotype and spirograph graphics for a light festival, applied to street posters, business cards and event credentials.",
    cover: 2,
    coverPos: "50% 50%",
    pages: [2, 3],
  },
  {
    id: "azulik-nye",
    title: "Azulik NYE",
    subtitle: "A journey to the 5th element",
    category: "Branding",
    year: "2021",
    roles: ["Event identity", "Web"],
    summary:
      "The identity and website for a New Year's Eve dinner and multisensory experience at SFER IK Tulum. A sacred-geometry mark links earth, wind, fire and water to humanity: five elements, five senses.",
    cover: 4,
    coverPos: "50% 50%",
    pages: [4, 5],
  },
  {
    id: "claro-musica",
    title: "Claro Música",
    subtitle: "América Móvil",
    category: "Digital",
    roles: ["Product design", "UI/UX"],
    summary:
      "UI/UX for Claro Música, América Móvil's music streaming platform: onboarding, discovery and the player experience.",
    cover: 36,
    pages: [36],
  },
  {
    id: "papalote",
    title: "Papalote Museo del Niño",
    subtitle: "Interactive experience",
    category: "Digital",
    roles: ["Concept", "UX", "Interface design"],
    summary:
      "Work on the museum's interactive experiences, from concept and UX through to interface design, including a laser-cutter station where kids design their own pieces.",
    cover: 37,
    coverPos: "95% 50%",
    pages: [37],
  },
  {
    id: "twolander",
    title: "Twolander",
    subtitle: "Home Abroad · magazine",
    category: "Editorial",
    roles: ["Editorial design", "Identity", "Art direction"],
    summary:
      "The masthead, identity and editorial system for a travel and culture magazine: airy layouts for photography and a playful illustrated food section.",
    cover: 41,
    coverSrc: "/work/covers/twolander.jpg",
    pages: [38, 39, 40, 41],
  },
  {
    id: "azulik-hive",
    title: "Azulik Hive",
    subtitle: "Brochure",
    category: "Editorial",
    year: "2021",
    roles: ["Editorial design"],
    summary:
      "An editorial brochure for Azulik Hive that pairs restrained typography with the brand's fashion and art collaborations.",
    cover: 28,
    coverPos: "40% 45%",
    coverZoom: 1.5,
    pages: [28],
  },
  {
    id: "la-quinta-emilia",
    title: "La Quinta Emilia",
    subtitle: "Casa productora",
    category: "Branding",
    roles: ["Brand identity", "Stationery"],
    summary:
      "An identity for a production house, built on a primitive, totem-like symbol and a classical serif, with a dark, sculptural mood for its imagery.",
    cover: 24,
    coverPos: "66% 42%",
    coverZoom: 2.1,
    pages: [23, 24],
  },
  {
    id: "in-between",
    title: "In Between",
    subtitle: "Azulik Sounds",
    category: "Art Direction",
    year: "2020",
    roles: ["Art direction", "Poster series"],
    summary:
      "A poster series for sunset sessions at Tseen Ja, with a 360° view over Tulum's jungle and the sea, in collages of texture, eclipse and orbit.",
    cover: 25,
    pages: [25],
  },
  {
    id: "tseen-ja",
    title: "Tseen Ja",
    subtitle: "Azulik · art & set design",
    category: "Art Direction",
    year: "2019",
    roles: ["Art", "Set design"],
    summary:
      "Collage artworks for the restaurant's campaign and a cocktail set design built from paper, stone and fibre.",
    credits: ["Set design: Roxana Fadanelli", "Photography: Santiago Baravalle", "Tulum, México"],
    cover: 27,
    coverPos: "58% 55%",
    coverZoom: 1.5,
    pages: [26, 27],
  },
  {
    id: "concepts",
    title: "Concept shoots",
    subtitle: "Aníkena & more",
    category: "Art Direction",
    roles: ["Art direction", "Concept creation"],
    summary:
      "Conceptual fashion and brand shoots: fabric, water and raw architecture used to tell the story of each collection.",
    credits: ["Art direction: Roxana Fadanelli", "Photography: Santiago Baravalle"],
    cover: 44,
    coverSrc: "/work/covers/concepts.jpg",
    pages: [42, 43, 44],
  },
];

// Full-width pages that rotate in the hero panel, each linked to its project.
export const HERO_SLIDES: { page: number; project: string; pos: string; alt: string }[] = [
  { page: 15, project: "country-lakes", pos: "50% 50%", alt: "Ophidia packaging with an embossed seal" },
  { page: 21, project: "gran-lagarto", pos: "50% 45%", alt: "Gran Lagarto golf jacket and leather glove" },
  { page: 44, project: "concepts", pos: "50% 35%", alt: "Three portraits from a concept shoot" },
  { page: 18, project: "country-lakes", pos: "50% 55%", alt: "Serona billboard campaign by the sea" },
  { page: 41, project: "twolander", pos: "50% 50%", alt: "Reading the illustrated food spread in a Twolander magazine" },
  { page: 3, project: "loop", pos: "50% 50%", alt: "Loop Light Festival bus-stop poster and cards" },
];

export const EXPERIENCE = [
  {
    period: "2022 — Present",
    role: "Freelance Art Director & Product Designer",
    org: "Independent",
    text: "Branding, creative direction, digital presence and design strategy for international brands.",
  },
  {
    period: "2019 — 2022",
    role: "Senior Design Manager",
    org: "AZULIK",
    text: "Led design for the luxury hospitality brand: brand identity, web design, art direction, UX and digital strategy.",
  },
  {
    period: "2017 — 2019",
    role: "Product Team Lead",
    org: "América Móvil",
    text: "Led product design for Claro's music platforms.",
  },
  {
    period: "2014 — 2016",
    role: "Senior UX Designer",
    org: "Cocolab",
    text: "Interactive digital experiences for museums and major brands, including Papalote Museo del Niño, Corona and Victoria.",
  },
  {
    period: "2011 — 2014",
    role: "Art Director",
    org: "ISUUE Magazine",
    text: "Editorial design and art direction.",
  },
];

export const CLIENTS = [
  "AZULIK",
  "América Móvil",
  "Claro Música",
  "Papalote Museo del Niño",
  "Cocolab",
  "Corona",
  "Victoria",
  "Roth Architecture",
  "Country Lakes",
  "ISUUE Magazine",
];

export const EMAIL = "roxana.fadanelli@gmail.com";

// Pastel cards in the "Services." row.
export const SERVICES = [
  {
    title: "Branding",
    text: "Logos and identity systems with their own glyphs, palettes and voice.",
    color: "var(--lavender)",
  },
  {
    title: "Art direction",
    text: "Concepts, shoots and campaigns that tell one story from start to finish.",
    color: "var(--lime)",
  },
  {
    title: "UI/UX design",
    text: "Websites and digital products designed around the people who use them.",
    color: "var(--rose)",
  },
  {
    title: "Editorial",
    text: "Magazines and brochures with clear systems and room for the images.",
    color: "var(--peach)",
  },
  {
    title: "Digital experiences",
    text: "Interactive experiences for museums and major brands, from concept to interface.",
    color: "var(--sky)",
  },
];

export const FAQ = [
  {
    q: "What kind of work do you take on?",
    a: "Branding and brand identity, art and creative direction, UI/UX and product design, web design, editorial design and digital experiences.",
  },
  {
    q: "What is your background?",
    a: "About ten years across design: art director at ISUUE Magazine, senior UX designer at Cocolab, product team lead at América Móvil and senior design manager at AZULIK. Since 2022 I work independently.",
  },
  {
    q: "Who have you worked with?",
    a: "AZULIK, América Móvil and Claro Música, Papalote Museo del Niño, Cocolab, Corona, Victoria, Roth Architecture and Country Lakes, among others.",
  },
  {
    q: "Which tools do you use?",
    a: "Figma, Illustrator, Photoshop and InDesign.",
  },
  {
    q: "Where are you based?",
    a: "In Mexico, working with brands in Mexico and abroad.",
  },
  {
    q: "How do we start?",
    a: "Send me a few lines about your project with the form below or by email, and I'll get back to you.",
  },
];
