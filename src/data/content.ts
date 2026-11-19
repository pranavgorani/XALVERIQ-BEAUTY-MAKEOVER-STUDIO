export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  duration?: string;
  tags?: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Bridal' | 'Hair' | 'Makeup' | 'Beauty' | 'Editorial';
  image: string;
  aspect: string;
  description?: string;
}

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export interface InstagramItem {
  id: string;
  image: string;
  caption: string;
  link: string;
}

export const siteContent = {
  meta: {
    title: "ELLARA STUDIO — Beauty, Style & Timeless Artistry",
    description: "Personalized makeup, elegant hairstyling, and beautiful experiences created around you.",
    ogImage: "/media/hero-poster.jpg",
    url: "https://ellara-studio.vercel.app",
    instagramHandle: "@yourstudio.demo",
    email: "hello@ellarastudio.com",
    phone: "+1 (555) 382-7491",
    address: "482 Atelier Mews, Design Quarter, Suite 300",
    hours: "Tuesday – Saturday: 9:00 AM – 6:00 PM (By Appointment Only)",
  },
  navigation: [
    { name: "Home", href: "#hero" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "About", href: "#about" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "BEAUTY · MAKEUP · HAIR · LUXURY",
    headingPrefix: "Beauty, Style & ",
    headingItalic: "Timeless Artistry",
    subtext: "Personalized makeup, elegant hairstyling, and beautiful experiences created around you.",
    ctaPrimary: "Book Your Appointment",
    ctaSecondary: "Explore Our Work",
    bottomStrip: "Personalized Artistry · Professional Styling · Refined Beauty Experiences",
    scrollIndicator: "SCROLL TO DISCOVER",
    posterImage: "/media/hero-poster.jpg",
  },
  taglineBand: {
    text: "Considered beauty. Personal expression. Unforgettable moments.",
  },
  services: {
    eyebrow: "OUR SERVICES",
    headingPrefix: "Beauty, ",
    headingItalic: "Thoughtfully Created.",
    subheading: "From your most important moments to everyday elegance.",
    footnote: "A curated service concept. Specific offerings and availability are confirmed on inquiry.",
    items: [
      {
        id: "bridal-makeup",
        number: "01",
        title: "Bridal Makeup",
        description: "Thoughtful bridal, engagement and reception looks, created around your individual style.",
        image: "/media/demo/bridal-garden.webp",
        duration: "120 - 180 min",
        tags: ["Bridal Consultation", "Waterproof Artistry", "Lash Architecture"],
      },
      {
        id: "occasion-makeup",
        number: "02",
        title: "Occasion Makeup",
        description: "Soft radiance or a statement look for celebrations, festive evenings and special moments.",
        image: "/media/occasion-evening.webp",
        duration: "60 - 90 min",
        tags: ["Evening Glamour", "Radiant Skin", "Custom Palette"],
      },
      {
        id: "hair-styling",
        number: "03",
        title: "Hair Styling",
        description: "Elegant buns, soft waves and considered finishing to bring your whole look together.",
        image: "/media/hair-updo.webp",
        duration: "60 - 75 min",
        tags: ["Textured Chignons", "Old Hollywood Waves", "Veil Placement"],
      },
      {
        id: "salon-beauty",
        number: "04",
        title: "Salon & Beauty",
        description: "Explore personalized hair and beauty care. Ask the studio which treatments are available.",
        image: "/media/beauty-details.webp",
        duration: "Variable",
        tags: ["Skin Preparation", "Bespoke Glazes", "Hydration Rituals"],
      },
      {
        id: "editorial-beauty",
        number: "05",
        title: "Editorial Beauty",
        description: "Expressive makeup and styling concepts for portraits, creative shoots and fashion stories.",
        image: "/media/editorial-studio.webp",
        duration: "Half / Full Day",
        tags: ["Creative Direction", "High-Def Textures", "On-Set Support"],
      },
    ] as ServiceItem[],
  },
  portfolio: {
    eyebrow: "THE ELLARA EDIT",
    headingPrefix: "Our Recent ",
    headingItalic: "Work",
    counter: "06 SELECTED LOOKS",
    categories: ["All", "Bridal", "Hair", "Makeup", "Beauty", "Editorial"] as const,
    items: [
      {
        id: "look-1",
        title: "A golden kind of love",
        category: "Bridal",
        image: "/media/demo/bridal-garden.webp",
        aspect: "aspect-[4/5]",
        description: "Golden hour bridal glow with delicate champagne shimmer and softly pinned botanical accents.",
      },
      {
        id: "look-2",
        title: "The art of the updo",
        category: "Hair",
        image: "/media/hair-updo.webp",
        aspect: "aspect-[3/4]",
        description: "Modern architectural French twist structured with airy texture and subtle face-framing tendrils.",
      },
      {
        id: "look-3",
        title: "Softly, in the spotlight",
        category: "Makeup",
        image: "/media/occasion-evening.webp",
        aspect: "aspect-[4/5]",
        description: "Velvet contouring, muted terracotta lips, and luminous skin crafted for an evening gala.",
      },
      {
        id: "look-4",
        title: "A room full of light",
        category: "Beauty",
        image: "/media/portrait-room.webp",
        aspect: "aspect-[3/4]",
        description: "Sun-drenched porcelain skin aesthetic celebrating clean textures and natural brow definition.",
      },
      {
        id: "look-5",
        title: "Naturally, in bloom",
        category: "Beauty",
        image: "/media/beauty-nature.webp",
        aspect: "aspect-[4/5]",
        description: "Dewy glass skin paired with petal-washed flush and brushed feathery brows.",
      },
      {
        id: "look-6",
        title: "The quiet muse",
        category: "Editorial",
        image: "/media/editorial-studio.webp",
        aspect: "aspect-[3/4]",
        description: "High-contrast editorial silhouette exploring monochromatic chocolate hues and glossy highlights.",
      },
    ] as PortfolioItem[],
    interiorBanner: {
      image: "/media/salon-interior.webp",
      caption: "A SPACE FOR YOUR STORY",
      subcaption: "Step into our serene, light-filled atelier designed for restorative beauty sessions and bespoke appointments.",
    },
  },
  about: {
    eyebrow: "ABOUT ELLARA STUDIO",
    headingPrefix: "The Art Behind ",
    headingItalic: "Every Look",
    body: "Beauty is personal. Your features, your style, your moment. Our vision is to bring these together through considered makeup and thoughtful styling, creating a look that feels beautifully, unmistakably you.",
    chips: [
      "Individual consultation",
      "Personalized styling",
      "Considered beauty",
      "Your occasion, your way",
    ],
    storyLinkText: "Our Story",
    storyDetails: "Founded on the philosophy of understated luxury, ELLARA STUDIO reimagines beauty as a tranquil ritual. We discard heavy-handed masks in favor of illuminating skin, sculpting natural contours, and designing hair that holds graceful movement throughout your celebration.",
    instagramHandle: "@yourstudio.demo",
    image: "/media/beauty-details.webp",
  },
  film: {
    eyebrow: "A MOMENT OF ELLARA",
    headingPrefix: "Beauty in ",
    headingItalic: "Motion.",
    buttonLabel: "WATCH THE FILM 00:08",
    posterImage: "/media/hero-poster.jpg",
    videoDescription: "An ambient vignette capturing the light, texture, and mindful artistry at ELLARA STUDIO.",
  },
  faq: {
    eyebrow: "A FEW THINGS TO KNOW",
    headingPrefix: "Before Your ",
    headingItalic: "Beautiful Moment",
    ctaText: "Let's talk about your look",
    items: [
      {
        id: "faq-1",
        number: "01",
        question: "How can I request an appointment?",
        answer: "You can submit an inquiry through our online booking request form or email our concierge. Every booking request is reviewed personally to ensure our artists have ample preparation time tailored to your needs. Please note that an initial inquiry does not constitute a guaranteed confirmation.",
      },
      {
        id: "faq-2",
        number: "02",
        question: "How early should I book?",
        answer: "For bridal celebrations and peak wedding seasons (October through May), we recommend inquiring 6 to 12 months in advance. For occasion styling, private portraits, and studio sessions, 3 to 6 weeks notice is ideal to secure your preferred date and time.",
      },
      {
        id: "faq-3",
        number: "03",
        question: "Do you offer bridal consultations?",
        answer: "Yes, bridal previews and thorough skin/styling consultations are the foundation of our bridal service. During this dedicated 2-hour session, we explore lighting, dress fabrications, veil placement, and multiple nuances before locking in your day-of timeline.",
      },
      {
        id: "faq-4",
        number: "04",
        question: "Are outstation services available?",
        answer: "Yes. Our team frequently travels for destination weddings, weekend retreats, and on-location editorial shoots worldwide. Outstation bookings include travel, accommodation, and per diem arrangements detailed transparently in your personalized proposal.",
      },
      {
        id: "faq-5",
        number: "05",
        question: "Can I request multiple services?",
        answer: "Absolutely. You can bundle hair styling, radiant makeup, and pre-event skin prep for yourself or your bridal party. When requesting your appointment, note the number of guests in your party so we can reserve our complete artist ensemble.",
      },
      {
        id: "faq-6",
        number: "06",
        question: "How do I confirm availability?",
        answer: "Availability is confirmed directly by our studio team after evaluating date logistics and service requirements. Once confirmed, a formal proposal and deposit link are shared to lock in your calendar date.",
      },
    ] as FaqItem[],
  },
  contact: {
    eyebrow: "YOUR MOMENT, BEAUTIFULLY MADE",
    headingPrefix: "Let's Create Your ",
    headingItalic: "Perfect Look",
    copy: "Every beautiful experience begins with a conversation.",
    subcopy: "Whether you are planning your wedding day, preparing for an evening celebration, or curating an editorial story, our artists are here to bring your vision to life.",
    formTitle: "Request an appointment",
    buttonLabel: "Try Booking Request",
    footnote: "An inquiry is the first step. Appointments are confirmed personally.",
    servicesList: [
      "Bridal Makeup",
      "Occasion Makeup",
      "Hair Styling",
      "Salon & Beauty",
      "Editorial Beauty",
    ],
  },
  instagram: {
    eyebrow: "ON INSTAGRAM",
    headingPrefix: "A Little More ",
    headingItalic: "Ellara",
    handle: "@yourstudio.demo",
    overlayText: "View the moment",
    items: [
      {
        id: "ig-1",
        image: "/media/insta-1.webp",
        caption: "Golden light caught across dewy cheekbones.",
        link: "https://instagram.com",
      },
      {
        id: "ig-2",
        image: "/media/insta-2.webp",
        caption: "Delicate hair accessories placed with intention.",
        link: "https://instagram.com",
      },
      {
        id: "ig-3",
        image: "/media/insta-3.webp",
        caption: "The calm before the celebration begins.",
        link: "https://instagram.com",
      },
      {
        id: "ig-4",
        image: "/media/insta-4.webp",
        caption: "Sculpted textures and bespoke lip pigments.",
        link: "https://instagram.com",
      },
    ] as InstagramItem[],
  },
  footer: {
    brand: "ELLARA STUDIO",
    tagline: "Beauty that feels like you.",
    ctaText: "Your next beautiful moment",
    ctaSubtext: "Reserve your consultation with our master stylists today.",
    copyright: "© 2026 ELLARA STUDIO. All rights reserved.",
    privacyText: "Privacy Policy",
  },
};
