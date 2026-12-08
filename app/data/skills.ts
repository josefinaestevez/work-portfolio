import type { SkillGroup } from "~/types";

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      { name: "JavaScript", icon: "/skills/javascript.svg" },
      { name: "TypeScript", icon: "/skills/typescript.svg" },
      { name: "React", icon: "/skills/react.svg" },
      { name: "Next.js", icon: "/skills/nextjs.svg" },
      { name: "Vue.js", icon: "/skills/vuejs.svg" },
      { name: "Nuxt", icon: "/skills/nuxtjs.svg" },
      { name: "HTML", icon: "/skills/html5.svg" },
      { name: "CSS", icon: "/skills/css.png" },
    ],
  },
  {
    title: "Backend and data",
    skills: [
      { name: "Node.js", icon: "/skills/nodejs.svg" },
      { name: "Python", icon: "/skills/python.svg" },
      { name: "Django", icon: "/skills/django.svg" },
      { name: "PostgreSQL", icon: "/skills/postgresql.svg" },
      { name: "MongoDB", icon: "/skills/mongodb.svg" },
    ],
  },
  {
    title: "AI",
    skills: [
      { name: "Claude API" },
      { name: "LLM agents" },
      { name: "Agent evaluation" },
      { name: "Structured outputs" },
      { name: "Prompt design" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: "/skills/git.svg" },
      { name: "A/B testing" },
      { name: "Jest", testing: true },
      { name: "Vitest", testing: true },
      { name: "Playwright", testing: true },
      { name: "Figma", icon: "/skills/figma.png" },
      { name: "Shopify", icon: "/skills/shopify.svg" },
    ],
  },
];
