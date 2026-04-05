import { clinicConfig } from "@/clinic.config";

export type Lang = "en" | "tr";

export const translations = {
  en: {
    hero: {
      eyebrow: "Luxury Aesthetic Clinic",
      name: clinicConfig.name,
      tagline: clinicConfig.tagline,
      description: clinicConfig.description,
      bookBtn: "Book Appointment",
      exploreBtn: "Explore Services",
      scrollLabel: "Scroll to discover",
      stats: [
        { value: "1,200+", label: "Happy Clients" },
        { value: "98%", label: "Satisfaction Rate" },
        { value: "15+", label: "Treatments" },
      ],
    },
    nav: {
      home: "Home",
      services: "Services",
      about: "About",
      blog: "Journal",
      contact: "Contact",
      book: "Book Now",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Our Services",
      subtitle:
        "Each treatment is tailored to your unique skin profile and delivered by certified specialists.",
      learnMore: "Learn more",
    },
    gallery: {
      eyebrow: "Portfolio",
      title: "Real Results",
      subtitle:
        "A curated selection of transformations from our clinic — every result tells a story.",
      beforeLabel: "Before",
      afterLabel: "After",
      treatments: [
        "Facial Rejuvenation",
        "Botox Refinement",
        "Laser Resurfacing",
        "Dermal Fillers",
        "Microneedling",
        "Skin Brightening",
      ],
    },
    team: {
      eyebrow: "The Experts",
      title: "Meet Our Team",
      subtitle:
        "World-class practitioners united by a passion for precision, artistry, and exceptional patient care.",
      bookWith: "Book a consultation",
    },
    testimonials: {
      eyebrow: "Client Stories",
      title: "What Our Clients Say",
      subtitle:
        "The most meaningful measure of our work is the confidence we help our clients discover.",
      verifiedClient: "Verified Client",
    },
    contact: {
      eyebrow: "Visit Us",
      title: "Begin Your Journey",
      subtitle:
        "Book a private consultation with one of our specialists and take the first step towards your transformation.",
      addressLabel: "Our Location",
      hoursLabel: "Opening Hours",
      followLabel: "Follow Us",
      mapPlaceholder: "Interactive map coming soon",
      bookBtn: "Book a Consultation",
      orCall: "Or call us",
    },
  },
  tr: {
    hero: {
      eyebrow: "Lüks Estetik Kliniği",
      name: clinicConfig.name,
      tagline: "Güzellik Buluşuyor Bilimle",
      description:
        "Beverly Hills'in en seçkin güzellik ve estetik kliniği — doğal güzelliğinizi ön plana çıkaran ileri düzey tedaviler.",
      bookBtn: "Randevu Al",
      exploreBtn: "Hizmetleri Keşfet",
      scrollLabel: "Keşfetmek için kaydır",
      stats: [
        { value: "1.200+", label: "Mutlu Müşteri" },
        { value: "%98", label: "Memnuniyet Oranı" },
        { value: "15+", label: "Tedavi" },
      ],
    },
    nav: {
      home: "Ana Sayfa",
      services: "Hizmetler",
      about: "Hakkımızda",
      blog: "Günlük",
      contact: "İletişim",
      book: "Rezervasyon",
    },
    services: {
      eyebrow: "Neler Sunuyoruz",
      title: "Hizmetlerimiz",
      subtitle:
        "Her tedavi, benzersiz cilt profilinize göre tasarlanır ve sertifikalı uzmanlarımız tarafından uygulanır.",
      learnMore: "Daha fazla",
    },
    gallery: {
      eyebrow: "Portföy",
      title: "Gerçek Sonuçlar",
      subtitle:
        "Kliniğimizden seçilmiş dönüşümler — her sonuç bir hikaye anlatır.",
      beforeLabel: "Önce",
      afterLabel: "Sonra",
      treatments: [
        "Yüz Gençleştirme",
        "Botoks Uygulaması",
        "Lazer Resurfacing",
        "Dolgu Tedavisi",
        "Mikro İğneleme",
        "Cilt Aydınlatma",
      ],
    },
    team: {
      eyebrow: "Uzmanlarımız",
      title: "Ekibimizle Tanışın",
      subtitle:
        "Hassasiyet, sanat ve olağanüstü hasta bakımı tutkusuyla bir araya gelen dünya standartlarında uzmanlar.",
      bookWith: "Konsültasyon al",
    },
    testimonials: {
      eyebrow: "Müşteri Hikayeleri",
      title: "Müşterilerimiz Ne Diyor",
      subtitle:
        "Çalışmamızın en anlamlı ölçüsü, müşterilerimizin keşfetmesine yardımcı olduğumuz özgüvendir.",
      verifiedClient: "Doğrulanmış Müşteri",
    },
    contact: {
      eyebrow: "Bizi Ziyaret Edin",
      title: "Yolculuğunuza Başlayın",
      subtitle:
        "Uzmanlarımızdan biriyle özel bir konsültasyon rezervasyonu yapın ve dönüşümünüze doğru ilk adımı atın.",
      addressLabel: "Konumumuz",
      hoursLabel: "Çalışma Saatleri",
      followLabel: "Bizi Takip Edin",
      mapPlaceholder: "Etkileşimli harita yakında",
      bookBtn: "Konsültasyon Rezervasyonu",
      orCall: "Ya da arayın",
    },
  },
} as const;

export type Translations = typeof translations;
