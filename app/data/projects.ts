import type { Project } from "~/types";

export const projects: Project[] = [
  {
    title: "Veyra",
    imageUrl: "/projects/veyra.webp",
    description:
      "A bilingual (EN/ES) tarot app for self-reflection: guided three-card readings, AI-suggested reflection questions, and a personal reading journal with sign-in.",
    techStack: ["Next.js", "React", "TypeScript", "Supabase", "Gemini API", "Tailwind CSS"],
    urlLink: "https://veyra-one.vercel.app/",
    repoLink: "https://github.com/josefinaestevez/veyra",
  },
  {
    title: "Marea Astrology (MVP)",
    imageUrl: "/projects/marea.webp",
    description:
      "A bilingual (EN/ES) astrology reflection app, formerly Phase: your birth chart, today's transits, your solar return and how two charts meet, from real ephemeris calculations and in plain language.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "astronomy-engine",
      "Open-Meteo geocoding",
      "Tailwind CSS",
    ],
    urlLink: "https://mareaastrology.com/",
    repoLink: "https://github.com/josefinaestevez/phase",
  },
  {
    title: "JOCHI",
    imageUrl: "/projects/jochi.webp",
    description:
      "Portfolio and booking site for my DJ/producer project: mixes with an embedded SoundCloud player, live event listings pulled from Resident Advisor, photo gallery, and press kit.",
    techStack: ["HTML", "CSS", "JavaScript", "RA GraphQL API", "SoundCloud embeds"],
    urlLink: "https://josefinaestevez.github.io/jochi-portfolio/",
    repoLink: "https://github.com/josefinaestevez/jochi-portfolio",
  },
  {
    title: "Neptu Goods",
    imageUrl: "/projects/neptu-goods.webp",
    description: "Co-founded a sustainable streetwear brand, offering high-quality, ethically made essentials.",
    techStack: [
      "Shopify",
      "Klaviyo",
      "Hoola",
      "Social Media Management",
      "Accounting and financial operations",
      "Copywriting",
    ],
    // The shop is no longer live; Instagram keeps the brand's work visible.
    instagramLink: "https://www.instagram.com/neptu.goods/",
  },
];
