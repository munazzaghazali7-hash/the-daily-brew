export const site = {
  name: "The Daily Brew",
  description:
    "The Daily Brew is a fictional neighborhood cafe. Browse the demo menu and see how a small cafe can share its story, hours, and a plan for a visit.",
  nav: [
    { href: "/menu", label: "Menu" },
    { href: "/our-story", label: "Our Story" },
    { href: "/visit", label: "Visit" },
  ],
  hero: {
    kicker: "Fictional neighborhood cafe",
    title: ["Stay", "awhile"],
    lede: "Unhurried coffee, warm pastry, and a quiet hour between things. This site is a concept for an independent cafe — not a real shop.",
    image: "/images/latte.webp",
    imageAlt:
      "Three cups of coffee with leaf-shaped latte art, set on a wooden table among potted plants",
    caption: "Concept photography",
  },
  story: {
    kicker: "Our story",
    title: "A quieter counter",
    paragraphs: [
      "The Daily Brew is an imagined neighborhood corner: ceramic cups, a small pastry case, and coffee made without a rush.",
      "A place for the everyday ritual. Take a seat, settle in, and let the rest of the day wait a little.",
    ],
  },
  visit: {
    address: ["Street address to be confirmed", "Neighborhood", "City"],
    addressNote:
      "Placeholder until a real location is chosen. A directions link will be added only after that address exists.",
    hours: [
      { days: "Monday – Friday", time: "Hours to be confirmed" },
      { days: "Saturday – Sunday", time: "Hours to be confirmed" },
    ],
    hoursNote: "Placeholder schedule for this concept site.",
    contactNote:
      "Phone and email will appear here when a real cafe supplies them. Nothing on this page starts a message or a reservation.",
    qrNote:
      "Table and counter QR codes should open the /menu route on the production site. Generate that code after the site is deployed, so it points at the live menu rather than a placeholder.",
  },
} as const;

export const gallery = [
  {
    src: "/images/hero.webp",
    alt: "Three people holding coffee cups together over a wooden table",
    caption: "Shared cups",
    className: "col-span-2 md:col-span-7",
  },
  {
    src: "/images/beans.webp",
    alt: "Espresso portafilters holding a finished latte, ground coffee, and whole beans",
    caption: "From the bar",
    className: "col-span-2 md:col-span-5 md:mt-16",
  },
  {
    src: "/images/croissant.webp",
    alt: "Two butter croissants on a dark board, dusted with sugar",
    caption: "Pastry case",
    className: "col-span-1 md:col-span-5",
  },
  {
    src: "/images/brunch.webp",
    alt: "Toast topped with yogurt and berries on a blue plate, beside a bowl of fruit",
    caption: "A morning plate",
    className: "col-span-1 md:col-span-7",
  },
] as const;
