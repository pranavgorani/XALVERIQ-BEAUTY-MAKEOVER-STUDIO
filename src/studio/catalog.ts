export const brand = process.env.NEXT_PUBLIC_STUDIO_NAME || "XALVERIQ";
export const services = [
  [
    "bridal",
    "Luxury Bridal",
    15000,
    0,
    "Kohl-lined eyes, rich lips and a luminous base balanced against your jewellery.",
  ],
  [
    "hd-makeup",
    "HD Makeup",
    20000,
    1,
    "Build thin layers of coverage for close portraits and detailed video.",
  ],
  [
    "airbrush",
    "Airbrush Makeup",
    25000,
    2,
    "A fine veil of colour with a softly diffused satin finish.",
  ],
  [
    "engagement",
    "Engagement",
    8000,
    3,
    "Softly defined eyes and a fresh rose lip for daytime celebrations.",
  ],
  [
    "reception",
    "Reception",
    12000,
    4,
    "Sculpted cheekbones and a statement lip under evening lights.",
  ],
  [
    "hairstyling",
    "Hairstyling",
    2000,
    5,
    "Plan a pinned bun, loose waves or a floral braid around the neckline.",
  ],
  [
    "party",
    "Party Makeup",
    3000,
    4,
    "One statement feature, with a choice of shimmer or bold lip.",
  ],
  [
    "haldi",
    "Haldi",
    5000,
    1,
    "Apricot tones and a light base for a sunlit ceremony.",
  ],
  [
    "mehendi",
    "Mehendi",
    6000,
    3,
    "Fresh colour, defined lashes and playful accents.",
  ],
  [
    "draping",
    "Saree Draping",
    1500,
    5,
    "Plan pleats and pin placement around movement and fabric weight.",
  ],
  [
    "fashion-editorial",
    "Fashion & Editorial",
    9000,
    2,
    "Develop a colour story around the collection and lighting.",
  ],
  [
    "celebrity",
    "Celebrity Styling",
    18000,
    4,
    "Coordinate camera-ready looks for appearances and press.",
  ],
  [
    "destination-wedding",
    "Destination Wedding",
    35000,
    0,
    "Build a portable bridal look around travel and venue conditions.",
  ],
  [
    "groom-makeup",
    "Groom Styling",
    4000,
    1,
    "Subtle tone correction and shine control for portraits.",
  ],
  [
    "bridesmaid",
    "Bridesmaid Makeup",
    4000,
    3,
    "Coordinate a group palette with individual finishes.",
  ],
  [
    "trial",
    "Makeup Trial",
    2000,
    2,
    "Compare two finishes and photograph them in daylight.",
  ],
].map(([id, name, price, image, description]) => ({
  id: String(id),
  name: String(name),
  price: Number(price),
  image: Number(image),
  description: String(description),
}));
export const extras = {
  Hair: 2000,
  Draping: 1500,
  Accessories: 500,
  Touchups: 1000,
  Premium: 2500,
};
export const artists = ["Mira", "Anaya"];
export const slots = ["09:00", "13:00", "17:00"];
export const events = [
  "Engagement",
  "Haldi",
  "Mehendi",
  "Sangeet",
  "Wedding",
  "Reception",
];
export const slug = (s: string) => s.toLowerCase().replaceAll(" ", "-");
export const looks = [
  "Royal Maharashtrian",
  "Traditional South Indian",
  "Punjabi Glamour",
  "Bengali Bridal",
  "Gujarati Bridal",
  "Contemporary Indian",
  "Minimal Bridal",
  "Soft Glam",
  "Editorial Luxury",
  "Christian Bridal",
];
export const courses = [
  "Self Makeup Masterclass",
  "Beginner Makeup Artistry",
  "Professional Bridal Makeup",
  "Advanced HD Makeup",
  "Airbrush Makeup",
  "Bridal Hairstyling",
  "Fashion and Editorial Makeup",
  "Saree Draping",
  "Makeup Business Management",
  "Social Media for Makeup Artists",
];
export const labs = [
  "Virtual Makeup",
  "3D Beauty",
  "Hairstyle",
  "Outfit Matching",
  "Bridal Look",
  "Moodboard",
  "Beauty Consultant",
  "Shade Finder",
  "Product Finder",
  "Wedding Planner",
  "Price Estimator",
  "Look Comparison",
];
export const menus: Record<string, string[]> = {
  dashboard: [
    "bookings",
    "saved-looks",
    "wedding-plan",
    "payments",
    "invoices",
    "profile",
    "notifications",
  ],
  "artist-dashboard": [
    "calendar",
    "clients",
    "assignments",
    "portfolio",
    "earnings",
  ],
  admin: [
    "bookings",
    "customers",
    "leads",
    "artists",
    "services",
    "packages",
    "payments",
    "portfolio",
    "academy",
    "inventory",
    "analytics",
    "automation",
    "content",
    "settings",
    "audit-logs",
  ],
};
export const pages = [
  "about",
  "services",
  "portfolio",
  "artists",
  "pricing",
  "packages",
  "testimonials",
  "academy",
  "blog",
  "contact",
  "faq",
  "ai-studio",
  "book",
  "booking-success",
  "consultation",
  "login",
  "register",
  "privacy",
  "terms",
  "cancellation",
  "refund-policy",
  "ai-disclaimer",
  "blog/bridal-trial",
  "blog/evening-light",
  ...services.map((s) => "services/" + s.id),
  ...[looks, artists, courses, labs].flatMap((a, i) =>
    a.map(
      (v) =>
        ["portfolio", "artists", "academy", "ai-studio"][i] + "/" + slug(v),
    ),
  ),
  ...Object.entries(menus).flatMap(([k, v]) => [
    k,
    ...v.map((p) => k + "/" + p),
  ]),
];
export const money = (paise: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(paise / 100);
export type Quote = {
  id: string;
  lines: Record<string, number>;
  total: number;
  deposit: number;
  expires: string;
  service: string;
};
export type Booking = {
  id: string;
  service: string;
  artist: string;
  date: string;
  time: string;
  status: string;
  details: string;
  total: number;
  deposit: number;
  paid: number;
  owner: string;
};
