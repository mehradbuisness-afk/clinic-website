export const clinicConfig = {
  name: "Lumière Beauty Clinic",
  tagline: "Where Beauty Meets Science",
  description:
    "A premier beauty and aesthetic clinic offering cutting-edge treatments tailored to enhance your natural beauty.",

  // Brand colors (sync with tailwind.config.ts)
  colors: {
    primary: "#C9A96E",   // warm gold
    secondary: "#F5EDE0", // soft cream
    accent: "#8B5E52",    // dusty rose
    dark: "#1A1A2E",      // deep navy
    light: "#FAFAF8",     // off-white
  },

  // Contact information
  contact: {
    phone: "+1 (555) 234-5678",
    email: "hello@lumierebeauty.com",
    address: {
      street: "123 Radiance Avenue, Suite 200",
      city: "Beverly Hills",
      state: "CA",
      zip: "90210",
      country: "USA",
    },
  },

  // Opening hours
  hours: {
    monday: "9:00 AM – 7:00 PM",
    tuesday: "9:00 AM – 7:00 PM",
    wednesday: "9:00 AM – 7:00 PM",
    thursday: "9:00 AM – 8:00 PM",
    friday: "9:00 AM – 8:00 PM",
    saturday: "10:00 AM – 6:00 PM",
    sunday: "Closed",
  },

  // Social media
  social: {
    instagram: "https://instagram.com/lumierebeauty",
    facebook: "https://facebook.com/lumierebeauty",
    tiktok: "https://tiktok.com/@lumierebeauty",
  },

  // Services offered
  services: [
    {
      id: "facial-treatments",
      name: "Facial Treatments",
      description:
        "Customised facials using medical-grade products to rejuvenate and restore your skin.",
      icon: "✦",
      featured: true,
    },
    {
      id: "botox-fillers",
      name: "Botox & Fillers",
      description:
        "Subtle, natural-looking injectables administered by certified practitioners.",
      icon: "◈",
      featured: true,
    },
    {
      id: "laser-therapy",
      name: "Laser Therapy",
      description:
        "Advanced laser treatments for hair removal, skin resurfacing, and pigmentation correction.",
      icon: "◉",
      featured: true,
    },
    {
      id: "body-contouring",
      name: "Body Contouring",
      description:
        "Non-invasive body sculpting to define and tone your silhouette.",
      icon: "◇",
      featured: true,
    },
    {
      id: "skincare-consultation",
      name: "Skincare Consultation",
      description:
        "One-on-one sessions with our expert dermatologists to build your perfect skincare routine.",
      icon: "◎",
      featured: true,
    },
    {
      id: "microneedling",
      name: "Microneedling",
      description:
        "Collagen-induction therapy for smoother, firmer, and more youthful-looking skin.",
      icon: "⬡",
      featured: true,
    },
  ],

  // Team members
  team: [
    {
      id: "dr-sofia-laurent",
      name: "Dr. Sofia Laurent",
      role: "Medical Director & Aesthetic Physician",
      bio: "Board-certified with 14 years in facial rejuvenation and non-surgical aesthetics. Trained in Paris and New York.",
      initials: "SL",
      gradient: "from-[#2a1f3d] to-[#1a1428]",
    },
    {
      id: "dr-james-holloway",
      name: "Dr. James Holloway",
      role: "Consultant Dermatologist",
      bio: "Expert in advanced laser protocols and skin science with a philosophy of precision, safety, and artistry.",
      initials: "JH",
      gradient: "from-[#1f2d2a] to-[#141c1a]",
    },
    {
      id: "mia-chen",
      name: "Mia Chen",
      role: "Lead Aesthetician",
      bio: "Certified in over 20 treatment modalities, Mia crafts bespoke facial journeys that deliver visible results.",
      initials: "MC",
      gradient: "from-[#2d1f22] to-[#1c1416]",
    },
    {
      id: "leila-karimov",
      name: "Leila Karimov",
      role: "Skincare Consultant",
      bio: "Dedicated to evidence-based routines and client education, helping every guest achieve lasting skin health.",
      initials: "LK",
      gradient: "from-[#1f2535] to-[#141720]",
    },
  ],

  // Client testimonials
  testimonials: [
    {
      id: "t1",
      name: "Emma R.",
      rating: 5,
      text: "Absolutely transformative. My skin has never looked this luminous — the facial treatment series exceeded every expectation I had.",
      service: "Facial Treatments",
      date: "November 2024",
    },
    {
      id: "t2",
      name: "Sophia M.",
      rating: 5,
      text: "The filler results are stunning — so natural you'd never know. Dr. Laurent has an extraordinary eye for balance and proportion.",
      service: "Botox & Fillers",
      date: "October 2024",
    },
    {
      id: "t3",
      name: "James T.",
      rating: 5,
      text: "Three laser sessions in and the difference is dramatic. Professional, precise, and the aftercare guidance was excellent.",
      service: "Laser Therapy",
      date: "September 2024",
    },
    {
      id: "t4",
      name: "Isabelle F.",
      rating: 5,
      text: "I've been a client for two years and the consistency here is remarkable. This is genuinely world-class aesthetic care.",
      service: "Skincare Consultation",
      date: "August 2024",
    },
    {
      id: "t5",
      name: "Nadia K.",
      rating: 5,
      text: "The microneedling was gentle and the results after just one session were beyond what I imagined possible.",
      service: "Microneedling",
      date: "December 2024",
    },
    {
      id: "t6",
      name: "Charlotte B.",
      rating: 5,
      text: "From the moment you walk in, every detail is considered. The atmosphere, the care, the results — a true luxury experience.",
      service: "Body Contouring",
      date: "November 2024",
    },
  ],

  // Booking link (replace with your scheduling platform URL)
  bookingUrl: "/contact",

  // SEO defaults
  seo: {
    title: "Lumière Beauty Clinic | Beverly Hills",
    description:
      "Premier beauty and aesthetic clinic in Beverly Hills. Book your consultation today.",
    keywords: [
      "beauty clinic",
      "aesthetic treatments",
      "botox",
      "fillers",
      "laser therapy",
      "Beverly Hills",
    ],
  },
} as const;

export type ClinicConfig = typeof clinicConfig;
