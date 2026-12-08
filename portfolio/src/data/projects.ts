// type = filter category (web | mobile | both). mockup = which device component renders it.
export type Screen = { src: string; label: string };
export type Project = { id: string; title: string; type: "web" | "mobile" | "both"; mockup: "desk-setup" | "laptop" | "phones"; status: "deployed" | "in-development"; description: string; stack: string[]; links: { demo?: string; caseStudy?: string }; screens: { web: Screen[]; mobile: Screen[] } };

export const projects: Project[] = [
  // ── Web-first projects (shown first under Web / Deployed filters) ──────────
  {
    id: "tesfa-website", title: "Tesfa", type: "web", mockup: "laptop", status: "deployed",
    description: "A website for a local civil society organization supporting vulnerable women, children and older people in Addis Ababa, with services, partners, impact stories, a donate call to action and a contact form.",
    stack: ["Responsive website", "Donate CTA", "Partners showcase", "Impact stories", "Contact form"],
    links: { demo: "https://tesfa.et", caseStudy: undefined },
    screens: {
      web: [{ src: "/projects/tesfa-website/web-1.jpg", label: "Home" }, { src: "/projects/tesfa-website/web-2.jpg", label: "About" }, { src: "/projects/tesfa-website/web-3.jpg", label: "Services" }, { src: "/projects/tesfa-website/web-4.jpg", label: "Partners" }, { src: "/projects/tesfa-website/web-5.jpg", label: "Impact stories" }, { src: "/projects/tesfa-website/web-6.jpg", label: "Contact" }],
      mobile: [],
    },
  },
  {
    id: "safespeak", title: "SafeSpeak", type: "both", mockup: "desk-setup", status: "deployed",
    description: "An anonymous abuse-reporting and case-management platform in English, Amharic and Afaan Oromo, with AI support chat and case tracking for reporters, police and admins.",
    stack: ["React Native", "React", "Node.js", "Express", "MongoDB", "NLP"],
    links: { demo: "https://safe-speak-csqk.vercel.app/home", caseStudy: "/safespeak-case-study.html" },
    screens: {
      // web-1 = "Voice report" is the default (index 0)
      web: [{ src: "/projects/safespeak/web-1.jpg", label: "Voice report" }, { src: "/projects/safespeak/web-2.jpg", label: "Home" }, { src: "/projects/safespeak/web-3.jpg", label: "How to report" }, { src: "/projects/safespeak/web-4.jpg", label: "Contact" }, { src: "/projects/safespeak/web-5.jpg", label: "Footer" }],
      // mobile-1 = "Home" is the default (index 0)
      mobile: [{ src: "/projects/safespeak/mobile-1.jpg", label: "Home" }, { src: "/projects/safespeak/mobile-2.jpg", label: "AI chat" }, { src: "/projects/safespeak/mobile-3.jpg", label: "Menu" }, { src: "/projects/safespeak/mobile-4.jpg", label: "Sign in" }],
    },
  },
  {
    id: "black-and-brown-coffee", title: "Black & Brown Coffee", type: "web", mockup: "laptop", status: "deployed",
    description: "A full-stack coffee shop web app with online ordering, QR code ordering, Chapa payments, English and Amharic support, and an admin dashboard for orders and products.",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "JWT"],
    links: { demo: "https://black-and-brown-coffee-shop.vercel.app", caseStudy: "/black-and-brown-case-study.html" },
    screens: {
      web: [{ src: "/projects/black-and-brown-coffee/web-1.jpg", label: "Home" }, { src: "/projects/black-and-brown-coffee/web-2.jpg", label: "Menu" }, { src: "/projects/black-and-brown-coffee/web-3.jpg", label: "Promotions" }, { src: "/projects/black-and-brown-coffee/web-4.jpg", label: "About" }, { src: "/projects/black-and-brown-coffee/web-5.jpg", label: "Testimonials" }, { src: "/projects/black-and-brown-coffee/web-6.jpg", label: "Contact" }],
      mobile: [],
    },
  },
  {
    id: "visit-jimma", title: "Visit Jimma", type: "web", mockup: "laptop", status: "deployed",
    description: "A tourism website for Jimma, Ethiopia: browse destinations, explore tour services and experiences, see tour packages and get in touch to plan a visit.",
    stack: ["Destinations", "Tour services", "Tour packages", "Booking", "Contact form"],
    links: { demo: "https://visit-jimma.vercel.app", caseStudy: "/visit-jimma-case-study.html" },
    screens: {
      web: [{ src: "/projects/visit-jimma/web-1.jpg", label: "Home" }, { src: "/projects/visit-jimma/web-2.jpg", label: "Services" }, { src: "/projects/visit-jimma/web-3.jpg", label: "Experiences" }, { src: "/projects/visit-jimma/web-4.jpg", label: "Destinations" }, { src: "/projects/visit-jimma/web-5.jpg", label: "Contact" }],
      mobile: [],
    },
  },
  // ── Mobile / Both projects ──────────────────────────────────────────────────
  {
    id: "green-house-cafe", title: "Green House Café", type: "both", mockup: "phones", status: "deployed",
    description: "A mobile-first café ordering web app and React Native app for dine-in guests: browse the menu by category, search dishes, see daily specials and add items to a cart, with a language switch.",
    stack: ["React Native", "Menu & categories", "Search", "Cart", "Daily specials", "Language switch"],
    links: { demo: "https://green-house-cafe.vercel.app/?table=7", caseStudy: "/green-house-cafe-case-study.html" },
    screens: {
      web: [],
      // mobile-1 = Home (default), mobile-2 = Menu
      mobile: [{ src: "/projects/green-house-cafe/mobile-1.jpg", label: "Home" }, { src: "/projects/green-house-cafe/mobile-2.jpg", label: "Menu" }],
    },
  },
  {
    id: "tesfa-cares", title: "Tesfa Cares", type: "mobile", mockup: "phones", status: "in-development",
    description: "A mobile app for Tesfa Social & Development Association where people can donate to a cause, volunteer, follow impact stories and see TSDA's partners.",
    stack: ["Donations", "Telebirr · CBE Birr · Card", "Volunteer sign-up", "Impact stories"],
    links: { caseStudy: "/tesfa-cares-case-study.html" },
    screens: {
      web: [],
      mobile: [{ src: "/projects/tesfa-cares/mobile-1.jpg", label: "Home" }, { src: "/projects/tesfa-cares/mobile-2.jpg", label: "Donate" }, { src: "/projects/tesfa-cares/mobile-3.jpg", label: "Impact" }],
    },
  },
];
