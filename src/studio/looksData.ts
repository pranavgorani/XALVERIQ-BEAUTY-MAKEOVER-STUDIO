import { slug } from "./catalog";

export const HERO_SLIDESHOW_CONFIG = {
  autoplay: true,
  infiniteLoop: true,
  autoplayInterval: 1250,
  autoplayIntervalMs: 1250,
  transitionDuration: 0.75,
  transitionDurationMs: 750,
} as const;

export type PortfolioLook = {
  slug: string;
  title: string;
  lookName: string;
  subtitle: string;
  category:
    | "Traditional Bridal"
    | "Regional Heritage"
    | "Modern & Minimal"
    | "Glam & Editorial";
  image: string;
  heroDesktopImage: string;
  heroMobileImage: string;
  heroFocalPoint: string;
  cardFocalPoint: string;
  heroTone: "light" | "warm";
  description: string;
  occasions: string[];
  makeupSummary: string;
  hairstyleSummary: string;
  makeupNotes: string;
  hairstyleNotes: string;
  jewelryNotes: string;
  stylingNotes: string;
  palette: { label: string; hex: string }[];
  recommendedService: string;
  suggestedArtist: "Mira" | "Anaya";
  duration: string;
};

export const portfolioLooks: PortfolioLook[] = [
  {
    slug: slug("Royal Maharashtrian"),
    title: "Royal Maharashtrian",
    lookName: "Terracotta Velvet",
    subtitle: "Paithani gold warmth, chandrakor bindi & sculpted kohl",
    category: "Regional Heritage",
    image: "/portfolio/royal-maharashtrian.jpg",
    heroDesktopImage: "/hero/royal-maharashtrian.jpg",
    heroMobileImage: "/portfolio/royal-maharashtrian.jpg",
    heroFocalPoint: "70% 20%",
    cardFocalPoint: "50% 20%",
    heroTone: "light",
    description:
      "Rooted in Peshwa-era grace, pairing a velvety matte terracotta-crimson lip and kohl-lined eyes with emerald Paithani weave, a pearl-encrusted Nath, and a classic jasmine-adorned Ambada bun.",
    occasions: ["Muhurat Wedding", "Saptapadi", "Daytime Ceremony"],
    makeupSummary: "Soft matte warm base, defined kohl & terracotta-red lip",
    hairstyleSummary: "Classic low Ambada bun framed with fresh mogra",
    makeupNotes:
      "Warm golden-beige velvet base with waterproof lower-lash kohl, bronzed crease definition, and a long-wear terracotta-crimson matte lip calibrated for morning mandap lighting.",
    hairstyleNotes:
      "Centre-parted sleek front crown anchored into a sculpted low Ambada chignon, wrapped seamlessly with multi-strand white mogra gajra.",
    jewelryNotes:
      "Traditional Kolhapuri Saaj choker, pearl-and-ruby Brahmani Nath, crescent red Chandrakor bindi, and gold jhumkas.",
    stylingNotes:
      "Crisp Nauvari or rich green-and-gold Paithani silk drape with structured shoulder pleats and concealed waist pins for effortless ceremony movement.",
    palette: [
      { label: "Lip", hex: "#9E372A" },
      { label: "Eye", hex: "#6F4E37" },
      { label: "Blush", hex: "#C8735C" },
      { label: "Silk", hex: "#1B5E3F" },
    ],
    recommendedService: "bridal",
    suggestedArtist: "Mira",
    duration: "3.5 – 4 hrs",
  },
  {
    slug: slug("Traditional South Indian"),
    title: "Traditional South Indian",
    lookName: "Bronze Temple Glow",
    subtitle: "Jasmine gajra architecture, bronze lids & temple gold",
    category: "Regional Heritage",
    image: "/5.webp",
    heroDesktopImage: "/hero/traditional-south-indian.jpg",
    heroMobileImage: "/5.webp",
    heroFocalPoint: "68% 18%",
    cardFocalPoint: "50% 22%",
    heroTone: "light",
    description:
      "Luminous warm skin balanced against heirloom temple gold, rich bronze-copper shimmer lids, crisp winged liner, and an opulent low chignon encircled by fresh jasmine buds.",
    occasions: ["Morning Muhurtham", "Temple Wedding", "Reception"],
    makeupSummary: "Bronze shimmer lids, crisp liner & warm berry-brick lip",
    hairstyleSummary: "Voluminous low floral bun or braided jadai",
    makeupNotes:
      "Sweat-resistant satin complexion with burnished bronze lid shimmer, deep espresso lash line, sculpted cheek warmth, and a muted berry-rose satin lip.",
    hairstyleNotes:
      "Textured side-swept tendrils leading into a dense low chignon wrapped in full-bloom mallige jasmine garlands (or long poola jadai braid).",
    jewelryNotes:
      "22k temple kasu mala, antique gold jhumkas with pearl drops, and classic oddiyanam waist belt.",
    stylingNotes:
      "Kanjeevaram silk pleats pressed flat at the pallu so temple necklaces sit cleanly without catching zari borders.",
    palette: [
      { label: "Lip", hex: "#8B423D" },
      { label: "Eye", hex: "#9C6B3B" },
      { label: "Blush", hex: "#BF6D59" },
      { label: "Gold", hex: "#D4AF6A" },
    ],
    recommendedService: "bridal",
    suggestedArtist: "Mira",
    duration: "3.5 – 4 hrs",
  },
  {
    slug: slug("Punjabi Glamour"),
    title: "Punjabi Glamour",
    lookName: "Rosewood Lustre",
    subtitle: "Luminous rose radiance, fluttery lashes & cascading waves",
    category: "Traditional Bridal",
    image: "/3.webp",
    heroDesktopImage: "/hero/punjabi-glamour.jpg",
    heroMobileImage: "/3.webp",
    heroFocalPoint: "68% 18%",
    cardFocalPoint: "50% 20%",
    heroTone: "light",
    description:
      "Joyful, camera-ready radiance with lifted rosy cheeks, diamond-lit inner eye corners, a plush rosewood satin lip, and voluminous glossy waves built for high-energy celebrations.",
    occasions: ["Anand Karaj", "Sangeet", "Engagement"],
    makeupSummary: "Radiant glass-satin skin, rosy flush & plush rosewood lip",
    hairstyleSummary: "Voluminous soft waves with centre-parted tikka anchor",
    makeupNotes:
      "Illuminated HD base with soft rose-peach cream blush, champagne lid brightness, wispy multi-length lashes, and a hydrating rosewood lip.",
    hairstyleNotes:
      "Root-lifted blowout styled into cascading S-waves with an invisible anchor loop supporting a diamond maang tikka without slipping.",
    jewelryNotes:
      "Polki and diamond collar choker, cascading chandbalis, and delicate pear-drop maang tikka.",
    stylingNotes:
      "Pastel lavender or rose-pink embroidered lehenga styled with an airy shoulder-pinned net dupatta that frames the waves.",
    palette: [
      { label: "Lip", hex: "#A84E5A" },
      { label: "Eye", hex: "#B98B7C" },
      { label: "Blush", hex: "#D87A7E" },
      { label: "Lehenga", hex: "#C6A4C2" },
    ],
    recommendedService: "hd-makeup",
    suggestedArtist: "Anaya",
    duration: "3 – 3.5 hrs",
  },
  {
    slug: slug("Bengali Bridal"),
    title: "Bengali Bridal",
    lookName: "Crimson Kolka",
    subtitle: "Chandan artwork, winged kohl & crimson Banarasi poise",
    category: "Regional Heritage",
    image: "/portfolio/bengali-bridal.jpg",
    heroDesktopImage: "/hero/bengali-bridal.jpg",
    heroMobileImage: "/portfolio/bengali-bridal.jpg",
    heroFocalPoint: "68% 18%",
    cardFocalPoint: "50% 18%",
    heroTone: "light",
    description:
      "Iconic Bengali bridal artistry celebrating intricate hand-painted white-and-red chandan brow arches, dramatic winged kohl, a luminous golden complexion, and a rich crimson lip.",
    occasions: ["Subho Drishti", "Biye", "Sindoor Daan"],
    makeupSummary: "Winged kohl eyes, hand-painted chandan & crimson satin lip",
    hairstyleSummary: "Sleek bridal bun anchored for mukut & veil",
    makeupNotes:
      "Precision waterproof gel winged liner, warm champagne-gold lid wash, hand-detailed kolka chandan motifs above each arch, and a classic velvet-crimson lip.",
    hairstyleNotes:
      "Smooth centre-parted low bun reinforced with dual pin tracks to carry the traditional tiara-style headpiece and Banarasi veil securely.",
    jewelryNotes:
      "Filigree gold sitahar and choker, layered jhumkas, delicate gold nath with chain, and pearl-lined mukut crown.",
    stylingNotes:
      "Red and ivory gold-zari Banarasi saree draped in classic aatpoure or structured bridal pleats with crisp shoulder symmetry.",
    palette: [
      { label: "Lip", hex: "#9E1F28" },
      { label: "Eye", hex: "#2A1F1D" },
      { label: "Blush", hex: "#C86A5B" },
      { label: "Banarasi", hex: "#B22229" },
    ],
    recommendedService: "bridal",
    suggestedArtist: "Mira",
    duration: "4 hrs",
  },
  {
    slug: slug("Gujarati Bridal"),
    title: "Gujarati Bridal",
    lookName: "Panetar Ruby",
    subtitle: "Panetar crimson & gold, kundan framing & timeless warmth",
    category: "Traditional Bridal",
    image: "/0.webp",
    heroDesktopImage: "/hero/gujarati-bridal.jpg",
    heroMobileImage: "/0.webp",
    heroFocalPoint: "68% 18%",
    cardFocalPoint: "50% 20%",
    heroTone: "light",
    description:
      "Opulent heirloom bridal elegance featuring a deep velvet crimson lip, warmly smoked hazel eyes, soft natural skin freckles preserved, and heavy kundan jewelry harmonized under a red-gold odhani.",
    occasions: ["Varmala", "Pheras", "Garba Night"],
    makeupSummary: "Warm sculpted lid, ruby matte lip & breathable satin skin",
    hairstyleSummary: "Structured low bridal bun supporting double dupatta drape",
    makeupNotes:
      "Breathable medium-to-full HD base that preserves natural skin warmth, matte cinnamon-bronze crease, soft kajal waterline, and deep velvet ruby lip.",
    hairstyleNotes:
      "Cushioned low bridal chignon engineered to hold a heavy gold borla/tikka and a double seedha-pallu head veil comfortably for 8+ hours.",
    jewelryNotes:
      "Statement uncut kundan choker, pearl-fringed jhumkas, and circular gold-and-pearl maang tikka.",
    stylingNotes:
      "Ivory-and-crimson Panetar or Bandhani gharchola draped across the shoulder and crown with balanced weight distribution.",
    palette: [
      { label: "Lip", hex: "#871E2E" },
      { label: "Eye", hex: "#76503D" },
      { label: "Blush", hex: "#C06D5E" },
      { label: "Panetar", hex: "#9D2129" },
    ],
    recommendedService: "bridal",
    suggestedArtist: "Mira",
    duration: "3.5 – 4 hrs",
  },
  {
    slug: slug("Contemporary Indian"),
    title: "Contemporary Indian",
    lookName: "Molten Gold Glow",
    subtitle: "Molten bronze lids, bronzed skin & effortless movement",
    category: "Modern & Minimal",
    image: "/2.webp",
    heroDesktopImage: "/hero/contemporary-indian.jpg",
    heroMobileImage: "/2.webp",
    heroFocalPoint: "68% 18%",
    cardFocalPoint: "50% 20%",
    heroTone: "light",
    description:
      "Sun-kissed modern glamour with molten antique-gold shimmer swept across the lids, high-beam champagne cheek glow, an understated mocha-rose lip, and windswept waves.",
    occasions: ["Cocktail", "Sangeet", "Destination Reception"],
    makeupSummary: "Molten bronze metallic eyes, dewy contour & mocha-nude lip",
    hairstyleSummary: "Side-swept voluminous editorial waves",
    makeupNotes:
      "Airbrushed golden-bronze skin finish, pressed metallic gold foil eye pigment with soft smoked outer corner, and a velvety spiced-rose nude lip.",
    hairstyleNotes:
      "Deep side-parted Hollywood-meets-beach waves finished with weightless shine mist for fluid motion under evening spotlights.",
    jewelryNotes:
      "Sculptural diamond floral drops, keeping the collarbone bare to highlight metallic embroidery.",
    stylingNotes:
      "Champagne-sequined modern saree gown or contemporary lehenga with clean lines and zero heavy dupatta pinning.",
    palette: [
      { label: "Lip", hex: "#8D5650" },
      { label: "Eye", hex: "#B08548" },
      { label: "Blush", hex: "#BC7458" },
      { label: "Glow", hex: "#E4C18D" },
    ],
    recommendedService: "airbrush",
    suggestedArtist: "Anaya",
    duration: "2.5 – 3 hrs",
  },
  {
    slug: slug("Minimal Bridal"),
    title: "Minimal Bridal",
    lookName: "Petal Rose Satin",
    subtitle: "Blush organza softness, pearl luster & winged precision",
    category: "Modern & Minimal",
    image: "/bride-1120.webp",
    heroDesktopImage: "/bride-1120.webp",
    heroMobileImage: "/bride-720.webp",
    heroFocalPoint: "64% 22%",
    cardFocalPoint: "50% 20%",
    heroTone: "light",
    description:
      "Whisper-light bridal luxury designed for intimate daylight vows: skin-like radiance, delicate champagne shimmer, feather-fine winged liner, and a sheer petal-rose lip.",
    occasions: ["Daytime Wedding", "Intimate Courtyard Vows", "Engagement"],
    makeupSummary: "Skin-like luminous base, micro-wing liner & rose-nude lip",
    hairstyleSummary: "Softly pinned low chignon with wispy face-framing strands",
    makeupNotes:
      "Sheer buildable airbrush skin, micro-feathered brows, subtle champagne lid glow, ultra-fine espresso wing, and a hydrated muted rose lip.",
    hairstyleNotes:
      "Airy textured low bun with delicate curly tendrils framing the jawline and a weightless veil comb tucked softly at the crown.",
    jewelryNotes:
      "Pearl-and-polki choker, classic pearl jhumkas, and minimalist drop maang tikka.",
    stylingNotes:
      "Powder-blush floral organza lehenga with an effortlessly draped single veil that catches golden-hour light.",
    palette: [
      { label: "Lip", hex: "#B2706B" },
      { label: "Eye", hex: "#C8A488" },
      { label: "Blush", hex: "#D69086" },
      { label: "Organza", hex: "#E3B8B2" },
    ],
    recommendedService: "airbrush",
    suggestedArtist: "Mira",
    duration: "3 hrs",
  },
  {
    slug: slug("Soft Glam"),
    title: "Soft Glam",
    lookName: "Dewy Caramel",
    subtitle: "Lit-from-within dewy skin, feathered brows & glossy nude",
    category: "Modern & Minimal",
    image: "/1.webp",
    heroDesktopImage: "/hero/soft-glam.jpg",
    heroMobileImage: "/1.webp",
    heroFocalPoint: "68% 18%",
    cardFocalPoint: "50% 20%",
    heroTone: "light",
    description:
      "Fresh, modern, and effortlessly polished: glass-skin hydration, brushed editorial brows, warm sun-flushed cheeks, and a high-shine rose-caramel lip.",
    occasions: ["Engagement", "Mehendi", "Roka", "Bridal Shower"],
    makeupSummary: "Dewy glass skin, brushed brows & glossy caramel-rose lip",
    hairstyleSummary: "Sleek sculpted pulled-back bun",
    makeupNotes:
      "Hydrating serum prep, micro-concealing instead of heavy foundation, liquid peach-rose cheek flush, individual lash accents, and glossy nude-rose lips.",
    hairstyleNotes:
      "Clean, sleek middle- or no-part pulled-back chignon with flyaway control to keep all focus on luminous bone structure.",
    jewelryNotes:
      "Sculpted 18k gold hoops or minimalist diamond studs for clean modern balance.",
    stylingNotes:
      "Tailored ivory silk, draped contemporary sari, or pastel indo-western silhouette.",
    palette: [
      { label: "Lip", hex: "#B56F68" },
      { label: "Eye", hex: "#A87C64" },
      { label: "Blush", hex: "#D58376" },
      { label: "Highlight", hex: "#F2D7BF" },
    ],
    recommendedService: "engagement",
    suggestedArtist: "Anaya",
    duration: "2 – 2.5 hrs",
  },
  {
    slug: slug("Editorial Luxury"),
    title: "Editorial Luxury",
    lookName: "Mulberry Couture",
    subtitle: "Smoky velvet kohl, plum-berry lip & architectural updo",
    category: "Glam & Editorial",
    image: "/4.webp",
    heroDesktopImage: "/hero/editorial-luxury.jpg",
    heroMobileImage: "/4.webp",
    heroFocalPoint: "68% 18%",
    cardFocalPoint: "50% 20%",
    heroTone: "warm",
    description:
      "High-fashion evening drama combining diffused charcoal-espresso smoky eyes, razor-sharp sculpted cheekbones, a deep velvet mulberry lip, and an architectural high chignon.",
    occasions: ["Reception", "Black-Tie Cocktail", "Fashion Editorial"],
    makeupSummary: "Smoky espresso-kohl eye, sculpted glow & deep berry lip",
    hairstyleSummary: "Architectural textured high updo with wispy tendrils",
    makeupNotes:
      "Satin-sculpted complexion with high-contrast cheekbone highlight, smudged obsidian-bronze smoky eye, tightlined waterline, and deep velvet plum-berry lip.",
    hairstyleNotes:
      "Lifted textured French chignon pinned high at the crown with deliberate soft ribbon-like tendrils framing the cheekbones.",
    jewelryNotes:
      "Smoky crystal and gunmetal floral ear studs paired with an open back or sculpted neckline.",
    stylingNotes:
      "Structured obsidian embellished gown or midnight-toned couture saree built for dramatic flash and evening candlelight.",
    palette: [
      { label: "Lip", hex: "#6B2335" },
      { label: "Eye", hex: "#3A2726" },
      { label: "Blush", hex: "#A8615D" },
      { label: "Couture", hex: "#211B1B" },
    ],
    recommendedService: "reception",
    suggestedArtist: "Anaya",
    duration: "2.5 – 3 hrs",
  },
  {
    slug: slug("Christian Bridal"),
    title: "Christian Bridal",
    lookName: "Porcelain Rose",
    subtitle: "Porcelain-rose radiance, Chantilly lace & cathedral tulle",
    category: "Modern & Minimal",
    image: "/portfolio/christian-bridal.jpg",
    heroDesktopImage: "/hero/christian-bridal.jpg",
    heroMobileImage: "/portfolio/christian-bridal.jpg",
    heroFocalPoint: "68% 18%",
    cardFocalPoint: "50% 18%",
    heroTone: "light",
    description:
      "Timeless romantic bridal elegance celebrating luminous porcelain-rose skin, soft champagne-taupe eyes, fluttery lashes, a petal-pink satin lip, and a sheer tulle veil tucked into an airy chignon.",
    occasions: ["Church Wedding", "Garden Vows", "Evening Reception"],
    makeupSummary: "Dewy porcelain-rose skin, champagne lid & petal-pink lip",
    hairstyleSummary: "Romantic textured low chignon with cathedral veil anchor",
    makeupNotes:
      "Weightless dewy skin prep, soft taupe-champagne wash across the lid, brown-black tightline for natural definition, rosewater blush, and petal-pink satin lip.",
    hairstyleNotes:
      "Softly twisted romantic low chignon with loose curled face-framers and an anchored comb positioned for seamless veil removal at reception.",
    jewelryNotes:
      "Luminous freshwater pearl drops and delicate platinum or white-gold solitaire accents.",
    stylingNotes:
      "Ivory Chantilly lace bridal gown paired with a sheer cathedral-length tulle veil.",
    palette: [
      { label: "Lip", hex: "#C98386" },
      { label: "Eye", hex: "#B49582" },
      { label: "Blush", hex: "#DE9A99" },
      { label: "Ivory", hex: "#F4EDE4" },
    ],
    recommendedService: "hd-makeup",
    suggestedArtist: "Mira",
    duration: "3 hrs",
  },
];

export function getPortfolioLook(lookSlug: string) {
  return portfolioLooks.find((l) => l.slug === lookSlug);
}

export type HairstylePreset = {
  id: string;
  name: string;
  category: "Traditional Bridal" | "Reception & Modern" | "Romantic & Floral";
  previewImage: string;
  suitableLengths: ("Short" | "Medium" | "Long")[];
  compatibleConcepts: string[];
  description: string;
  prepNote: string;
  crownStructure: string;
  extensionAdvice: Record<"Short" | "Medium" | "Long", string>;
  matchingJewelry: string;
  veilTip: string;
  duration: string;
  silhouette: "bun" | "floral-bun" | "braid" | "waves" | "curls" | "ponytail" | "half-up" | "ambada";
};

export const hairstylePresets: HairstylePreset[] = [
  {
    id: "floral-bun",
    name: "Floral Bun",
    category: "Romantic & Floral",
    previewImage: "/5.webp",
    suitableLengths: ["Medium", "Long"],
    compatibleConcepts: ["Elegant Traditional", "Minimal Natural", "Modern Luxury"],
    description:
      "Sculpted low chignon wrapped in fresh mogra, baby's breath, or seasonal rosebuds for timeless ceremony poise.",
    prepNote: "Blow-dry with light volumizing mousse, textured with matte grip spray.",
    crownStructure: "Soft middle or slight side part with cushioned crown lift.",
    extensionAdvice: {
      Short: "Recommended: 12–14 inch donut padding + matching clip-in bun wrap for fullness.",
      Medium: "Optional light mesh donut insert to balance heavy flower garlands.",
      Long: "Natural length fills the chignon cleanly; double-anchor U-pins for floral weight.",
    },
    matchingJewelry: "Temple jhumkas, kundan chandbalis & delicate matha patti.",
    veilTip: "Pin the dupatta/veil slightly above the floral halo so blooms remain visible.",
    duration: "60 – 75 min",
    silhouette: "floral-bun",
  },
  {
    id: "traditional-bridal",
    name: "Traditional Bridal Bun",
    category: "Traditional Bridal",
    previewImage: "/portfolio/royal-maharashtrian.jpg",
    suitableLengths: ["Short", "Medium", "Long"],
    compatibleConcepts: ["Elegant Traditional", "Minimal Natural"],
    description:
      "Heritage Ambada or structured bridal bun engineered to bear heavy maang tikka, borla, and double bridal dupattas.",
    prepNote: "Root-crimping at the crown with clean sleek combing at the temple.",
    crownStructure: "Precision centre parting with reinforced tikka anchor track.",
    extensionAdvice: {
      Short: "Use a lightweight braided hairpiece base to lock dupatta pins securely.",
      Medium: "Small internal bun cushion supports head-veil tension all ceremony long.",
      Long: "Coiled figure-eight base distributes weight evenly across the nape.",
    },
    matchingJewelry: "Nath, Kolhapuri saaj, borla or heavy kundan maang tikka.",
    veilTip: "Anchor dupatta comb directly into the braided anchor ring above the bun.",
    duration: "65 – 80 min",
    silhouette: "ambada",
  },
  {
    id: "bun",
    name: "Sleek Sculpted Bun",
    category: "Reception & Modern",
    previewImage: "/1.webp",
    suitableLengths: ["Short", "Medium", "Long"],
    compatibleConcepts: ["Modern Luxury", "Minimal Natural"],
    description:
      "Architectural editorial low or mid chignon with mirror-gloss smoothing and clean facial framing.",
    prepNote: "Silk serum press + boar-bristle smoothing and flexible anti-humidity lacquer.",
    crownStructure: "Clean centre part or pulled-back sleek contour without flyaways.",
    extensionAdvice: {
      Short: "Chignon clip-in wrap creates an effortless crisp knot in 10 minutes.",
      Medium: "Ideal natural length for a tight sculpted knot.",
      Long: "Twist into a low architectural figure-eight knot at the nape.",
    },
    matchingJewelry: "Sculptural gold hoops, diamond studs or statement collar necklace.",
    veilTip: "Best worn veil-free or with a minimalist pearl-pinned sheer cape.",
    duration: "45 – 60 min",
    silhouette: "bun",
  },
  {
    id: "braid",
    name: "Jasmine & Pearl Braid",
    category: "Romantic & Floral",
    previewImage: "/portfolio/bengali-bridal.jpg",
    suitableLengths: ["Medium", "Long"],
    compatibleConcepts: ["Elegant Traditional", "Minimal Natural"],
    description:
      "Intricate fishtail or heritage three-strand braid woven with fresh jasmine buds, pearls, or gold parandi.",
    prepNote: "Texturizing wave iron + dry powder grip so braids hold plump dimension.",
    crownStructure: "Softly tousled crown or traditional braided hairline framing.",
    extensionAdvice: {
      Short: "Requires 20–24 inch weft extensions matched to hair root tone.",
      Medium: "Add 1 clip-in volume weft for thick, photogenic braid width.",
      Long: "Natural length creates a lush, cascading bridal braid down the back.",
    },
    matchingJewelry: "Jhumkas, pearl hair chains & heirloom parandi accents.",
    veilTip: "Drape dupatta across one shoulder so the full braid silhouette stays visible.",
    duration: "75 – 90 min",
    silhouette: "braid",
  },
  {
    id: "waves",
    name: "Hollywood Waves",
    category: "Reception & Modern",
    previewImage: "/2.webp",
    suitableLengths: ["Medium", "Long"],
    compatibleConcepts: ["Modern Luxury", "Elegant Traditional"],
    description:
      "Lustrous, sculpted S-waves brushed into a seamless liquid-silk cascade for evening receptions and cocktails.",
    prepNote: "Thermal shine mist, pin-curl cooling clips, and wide-tooth wave brushing.",
    crownStructure: "Deep side part tucked behind one ear to showcase statement earrings.",
    extensionAdvice: {
      Short: "Add 16–18 inch seamless clip-in extensions for continuous S-wave flow.",
      Medium: "Optional single weft for extra lower-end density.",
      Long: "Optimal length for dramatic over-the-shoulder waves.",
    },
    matchingJewelry: "Diamond floral drops, tennis bracelets & open necklines.",
    veilTip: "Keep dupatta draped lightly at the elbows or skip veil entirely.",
    duration: "60 – 75 min",
    silhouette: "waves",
  },
  {
    id: "curls",
    name: "Voluminous Soft Curls",
    category: "Romantic & Floral",
    previewImage: "/3.webp",
    suitableLengths: ["Short", "Medium", "Long"],
    compatibleConcepts: ["Elegant Traditional", "Modern Luxury", "Minimal Natural"],
    description:
      "Bouncy, airy curls with crown lift and natural movement — ideal for Sangeet, Mehendi, and sunlit ceremonies.",
    prepNote: "Heat-protectant bounce spray + alternating barrel directions for airy lift.",
    crownStructure: "Soft centre part with tikka loop or subtle half-crown twist.",
    extensionAdvice: {
      Short: "Short bob curls look chic and playful with pearl side pins.",
      Medium: "Full natural bounce works beautifully without extensions.",
      Long: "Pin curls briefly while cooling to lock springiness through dancing.",
    },
    matchingJewelry: "Polki tikka, chandbalis & floral hathphool.",
    veilTip: "Pin sheer net dupatta lightly at the back crown.",
    duration: "50 – 65 min",
    silhouette: "curls",
  },
  {
    id: "ponytail",
    name: "Reception Textured Ponytail",
    category: "Reception & Modern",
    previewImage: "/4.webp",
    suitableLengths: ["Medium", "Long"],
    compatibleConcepts: ["Modern Luxury", "Minimal Natural"],
    description:
      "Elevated mid-to-high textured ponytail with wrapped base, soft face-framing tendrils, and effortless glamour.",
    prepNote: "Crown back-combing + concealed bungee elastic and gloss mist.",
    crownStructure: "Lifted crown with wispy cheek-skimming tendrils.",
    extensionAdvice: {
      Short: "Wrap-around ponytail extension creates instant length and swing.",
      Medium: "1 clip-in ponytail piece adds red-carpet fullness.",
      Long: "Double-stacked ponytail technique adds dramatic vertical lift.",
    },
    matchingJewelry: "Linear crystal drops & sleek chokers.",
    veilTip: "Designed for cape gowns, sequined sarees & veil-free receptions.",
    duration: "45 – 55 min",
    silhouette: "ponytail",
  },
  {
    id: "reception-style",
    name: "Romantic Half-Up Chignon",
    category: "Reception & Modern",
    previewImage: "/portfolio/christian-bridal.jpg",
    suitableLengths: ["Short", "Medium", "Long"],
    compatibleConcepts: ["Minimal Natural", "Modern Luxury", "Elegant Traditional"],
    description:
      "Textured twisted half-up crown cascading into curled ends or convertible veil-ready low chignon.",
    prepNote: "Soft thermal wave prep with flexible texture dust at the crown.",
    crownStructure: "Softly twisted halo crown with delicate tendrils.",
    extensionAdvice: {
      Short: "Ideal even on shoulder-length hair with pearl comb accents.",
      Medium: "Balanced proportion between twisted crown and flowing ends.",
      Long: "Effortlessly frames back-detailed gowns and open-back blouses.",
    },
    matchingJewelry: "Freshwater pearl drops, delicate vine hairpins & pendant sets.",
    veilTip: "Tuck veil comb directly beneath the twisted crown knot.",
    duration: "55 – 70 min",
    silhouette: "half-up",
  },
];

export const beautyLabModules = [
  {
    slug: "virtual-makeup",
    title: "Virtual Makeup",
    badge: "On-Device AI",
    description:
      "Live face-landmark try-on with lipstick, eyeshadow, blush, intensity, finish, and before/after comparison.",
  },
  {
    slug: "3d-beauty",
    title: "3D Beauty",
    badge: "3D WebGL",
    description:
      "Interactive 3D cosmetics atelier & beauty bust preview with lip finish, eyeshadow, blush, brow & lighting controls.",
  },
  {
    slug: "hairstyle",
    title: "Hairstyle",
    badge: "Live Model Preview",
    description:
      "Pair hair silhouettes, length, accessories, and outfit tones with an interactive right-hand styling preview.",
  },
  {
    slug: "outfit-matching",
    title: "Outfit Matching",
    badge: "Color Harmony",
    description:
      "Sample any outfit photo or swatch locally to generate balanced lip, eye, blush, and jewelry harmonies.",
  },
  {
    slug: "bridal-look",
    title: "Bridal Look",
    badge: "Bridal Blueprint",
    description:
      "Discover regional and contemporary bridal looks tailored to ceremony lighting, draping, and jewelry.",
  },
  {
    slug: "moodboard",
    title: "Moodboard",
    badge: "Board Builder",
    description:
      "Curate portfolio looks, custom hex palettes, hair notes, and ceremony briefs into a printable studio board.",
  },
  {
    slug: "beauty-consultant",
    title: "Beauty Consultant",
    badge: "Atelier Guidance",
    description:
      "Ask skin-prep, shade-balancing, and bridal longevity questions with AI or structured local studio advice.",
  },
  {
    slug: "shade-finder",
    title: "Shade Finder",
    badge: "Undertone Guide",
    description:
      "Match skin depth, undertone, and finish preferences to harmonious foundation, lip, and blush families.",
  },
  {
    slug: "product-finder",
    title: "Product Finder",
    badge: "Kit Curation",
    description:
      "Filter studio-grade product types, finishes, and brush pairings tailored to skin type and longevity.",
  },
  {
    slug: "wedding-planner",
    title: "Wedding Planner",
    badge: "Timeline & ICS",
    description:
      "Schedule Haldi, Mehendi, Sangeet, Wedding & Reception styling windows and export calendar files.",
  },
  {
    slug: "price-estimator",
    title: "Price Estimator",
    badge: "Itemized Quote",
    description:
      "Calculate transparent estimates across people, ceremonies, travel, hair, and draping into booking.",
  },
  {
    slug: "look-comparison",
    title: "Look Comparison",
    badge: "Side-by-Side",
    description:
      "Compare two signature makeover styles side by side with split-slider and structured feature matrix.",
  },
];
