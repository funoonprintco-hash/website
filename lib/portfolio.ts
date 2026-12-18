// Client names and images approved by the user for publication on 20 November 2026.
// Do not infer production specifications or project outcomes from photographs.
export type WorkCategory =
  | "Business Cards & Stationery"
  | "Corporate Gifts"
  | "Apparel"
  | "Packaging"
  | "Events & Promotional Merchandise"
  | "Digital Business Cards";
export type WorkItem = {
  slug: string;
  title: string;
  category: WorkCategory;
  image: string;
  imageAlt: string;
  client: string;
  size?: "wide" | "tall" | "regular";
  note?: string;
  description: string;
  relatedProducts: string[];
  gallery: { src: string; alt: string }[];
  specifications?: { label: string; value: string }[];
  video?: string;
  deliverables: string[];
  // Publish project narratives only after the client supplies and approves the facts.
  caseStudy?: {
    approved: boolean;
    brief: string;
    challenge: string;
    approach: string;
    outcome: string;
    lessons: string[];
  };
};
const shadowCurtains: WorkItem = {
  slug: "shadow-curtains-business-cards",
  title: "Business Cards",
  category: "Business Cards & Stationery",
  image: "/work/shadow-curtains-business-cards-private.webp",
  imageAlt: "Shadow Curtains vertical business cards in maroon and ivory on a charcoal background",
  client: "Shadow Curtains",
  size: "tall",
  deliverables: ["Double-sided business cards", "Vertical branded card design"],
  description: "A business-card project for Shadow Curtains, pairing a deep maroon and ivory palette with curved brand graphics and a clear, double-sided layout.",
  note: "Styled presentation of the completed project. Contact lines are obscured.",
  relatedProducts: ["business-cards", "corporate-printing"],
  gallery: [{ src: "/work/shadow-curtains-business-cards-private.webp", alt: "Front and back of the Shadow Curtains business cards with contact lines obscured" }],
};
export const workItems: WorkItem[] = [
  {
    slug: "business-cards",
    title: "Business Cards",
    category: "Business Cards & Stationery",
    image: "/work/maxline-card-after-v2.webp",
    imageAlt:
      "Maxline vertical business-card redesign mockup with rounded corners and sample contact details",
    client: "Maxline",
    deliverables: [
      "Printed business cards",
      "Vertical card design with rounded corners",
    ],
    size: "wide",
    note: "Mockups use sample contact details; QR codes are blurred.",
    description:
      "A business-card project for Maxline, bringing the company’s identity into an everyday point of contact. The redesign moves from a horizontal layout to a vertical format, with rounded corners and a prominent blue contact area.",
    relatedProducts: ["business-cards", "corporate-printing"],
    gallery: [
      {
        src: "/work/maxline-card-after-v2.webp",
        alt: "Maxline redesigned vertical business cards",
      },
    ],
  },
  {
    slug: "exhibition-banner",
    title: "Roll-Up Banner",
    category: "Events & Promotional Merchandise",
    image: "/work/maxline-banner.jpeg",
    imageAlt: "Completed Maxline roll-up banner displayed in an interior",
    client: "Maxline",
    deliverables: [
      "Branded roll-up banner",
      "Freestanding display shown in the completed-project photograph",
    ],
    size: "tall",
    description:
      "A freestanding roll-up banner for Maxline, translating its corporate identity into a larger display format. The completed piece brings the company’s message into a shared physical space.",
    relatedProducts: ["roll-up-banners", "brochures"],
    gallery: [
      {
        src: "/work/maxline-banner.jpeg",
        alt: "The completed Maxline roll-up banner",
      },
    ],
  },
  {
    slug: "maxline-corporate-gifts",
    title: "Corporate Gifts",
    category: "Corporate Gifts",
    image: "/work/maxline-gifts-mug.webp",
    imageAlt: "Styled image of a black Maxline-branded mug with a contrasting base",
    client: "Maxline",
    deliverables: ["Branded carry bags", "Branded USB drives", "Branded desk accessories", "Branded mugs", "Branded spiral notebooks"],
    description: "A corporate-gifts project for Maxline, carrying its identity across bags, USB drives, desk accessories, mugs and notebooks. A consistent brand presence across a selection of everyday items.",
    note: "Styled product images supplied for this project. Product specifications are confirmed individually for each new order.",
    relatedProducts: ["corporate-gifts"],
    gallery: [
      {src:"/work/maxline-gifts-bag.webp",alt:"Maxline branded carry bag — styled product image"},
      {src:"/work/maxline-gifts-usb.webp",alt:"Maxline branded USB drive — styled product image"},
      {src:"/work/maxline-gifts-desk-accessory.webp",alt:"Maxline branded desk accessory — styled product image"},
      {src:"/work/maxline-gifts-notebook.webp",alt:"Maxline blue spiral notebook with world-map cover — styled product image"},
      {src:"/work/maxline-gifts-mug.webp",alt:"Maxline branded mug — styled product image"},
    ],
  },
  {
    slug: "maxline-polo",
    title: "Branded Polo",
    category: "Apparel",
    image: "/work/maxline-polo.webp",
    imageAlt: "Styled image of a white polo shirt with Maxline branding on the chest",
    client: "Maxline",
    deliverables: ["Maxline-branded polo shirt"],
    description: "A white polo carrying Maxline’s identity on the chest. A simple, consistent presentation for branded corporate apparel.",
    note: "Styled product image supplied for this project. Fabric, sizing and branding methods are confirmed individually for each new order.",
    relatedProducts: ["corporate-apparel"],
    gallery: [{src:"/work/maxline-polo.webp",alt:"White Maxline-branded polo shirt — styled product image"}],
  },
  shadowCurtains,
  {
    slug: "ls-nation-oversized-tshirt",
    title: "Oversized T-Shirt",
    category: "Apparel",
    client: "LS Nation UAE",
    image: "/work/ls-nation-oversized-tshirt.webp",
    imageAlt: "Olive-grey oversized T-shirt with LS Nation UAE chest branding",
    deliverables: ["Branded oversized T-shirt"],
    description: "An oversized T-shirt project for LS Nation UAE, featuring a muted olive-grey colour and branded chest artwork.",
    note: "Styled presentation of the completed apparel project.",
    relatedProducts: ["corporate-apparel"],
    gallery: [{ src: "/work/ls-nation-oversized-tshirt.webp", alt: "LS Nation UAE oversized T-shirt with dropped shoulders and left-chest branding" }],
  },
  {
    slug: "black-bullet-branded-apparel",
    title: "Branded Apparel",
    category: "Apparel",
    client: "Black Bullet Performance Garage",
    image: "/work/black-bullet-studio.webp",
    imageAlt: "Three-view presentation of Black Bullet Performance Garage charcoal polo with front, back and sleeve branding",
    deliverables: ["Branded garments with chest and sleeve graphics"],
    description: "Branded apparel for Black Bullet Performance Garage, with its distinctive red and white identity carried across dark garments.",
    relatedProducts: ["corporate-apparel"],
    note: "Studio-styled presentation alongside a photograph of the completed order.",
    gallery: [
      { src: "/work/black-bullet-studio.webp", alt: "Front, back and side views of Black Bullet Performance Garage branded polo" },
      { src: "/work/black-bullet-branded-apparel.webp", alt: "Photograph of the completed Black Bullet Performance Garage apparel order" },
    ],
  },
  {
    slug: "maxline-2027-desktop-calendar",
    title: "2027 Desktop Calendar",
    category: "Corporate Gifts",
    client: "Maxline",
    image: "/work/maxline-2027-calendar.webp",
    imageAlt: "Maxline 2027 blue and white desktop calendar with anniversary emblem and spiral binding",
    deliverables: ["Branded 2027 desktop calendar", "Spiral-bound pages and freestanding triangular base"],
    description: "A branded desktop calendar for Maxline, featuring the company’s blue identity, 20th anniversary emblem and logistics imagery for 2027.",
    note: "Studio-styled mockup alongside a still from the completed order. Small contact details and QR on the mockup are illustrative.",
    relatedProducts: ["corporate-gifts", "corporate-printing"],
    gallery: [
      { src: "/work/maxline-2027-calendar.webp", alt: "Studio-styled presentation of the Maxline desk calendar" },
      { src: "/work/maxline-2027-calendar-original.webp", alt: "Original video still showing the completed Maxline 2027 calendar" },
    ],
  },
];
export const workFilters: (WorkCategory | "All")[] = [
  "All",
  "Business Cards & Stationery",
  "Corporate Gifts",
  "Apparel",
  "Packaging",
  "Events & Promotional Merchandise",
  "Digital Business Cards",
];
