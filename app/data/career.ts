import type { CareerEntry } from "~/types";

export const timeline: CareerEntry[] = [
  {
    id: "nanlabs",
    company: [
      { name: "NaNLABS", url: "https://www.nan-labs.com/" },
      ", full-time with ",
      { name: "Machine & Folk", url: "https://machineandfolk.com/" },
    ],
    jobTitle: "Senior Software Engineer",
    location: "Barcelona, Spain (Remote)",
    duration: "October 2025 - Present",
    jobScope: [
      "Machine & Folk is a boutique AI consultancy. I work full-time in its small product team, taking AI products from prototype to production for a global consumer-goods enterprise.",
      "AI business-intelligence platform: full-stack engineer on a Next.js/TypeScript platform where a Claude-based agent answers commercial questions over retail sales data. Worked on the agent, its evaluation tooling, reports and data features.",
      "Enterprise integration: worked on making the platform production-ready for the client, including Microsoft Entra sign-in for background jobs, read-only safeguards on database queries, and routing LLM calls through the client's AI gateway.",
      "AI compliance reviewer: built the evaluation runner and human-review screens for a product that checks marketing content against regulatory documents and produces traceable findings for sign-off.",
      "Data and internal tools: wrote PySpark pipelines that load retailer sales data, and built a Slack bot with memory and meeting-transcript features for a delivery-insights tool.",
    ],
    techStack: ["TypeScript", "Next.js", "React", "Node.js", "PostgreSQL", "Claude API", "Python"],
  },
  {
    id: "tidal",
    company: [{ name: "TIDAL", url: "https://tidal.com/" }, " (", { name: "Block", url: "https://block.xyz/" }, ")"],
    logo: "/work/block-white.webp",
    jobTitle: "Senior Software Engineer (L5 → L6)",
    location: "Barcelona, Spain (Remote)",
    duration: "May 2022 - December 2024",
    jobScope: [
      "TIDAL is a global music streaming platform owned by Block (formerly Square), a tech company founded by Twitter co-founder Jack Dorsey. TIDAL is known for its high-quality audio and artist-first philosophy.",
      "As part of the Web Growth team, I worked on user acquisition and activation initiatives, with a focus on improving signup flows, running experiments, and managing technical debt across our core frontend applications. The frontend was built using a microservices architecture, allowing for cross-team ownership and independent deployment of features. I collaborated closely with product, design, backend, QA, and data.",
      "Promoted from Level 5 to Level 6 at Block within 2 years, through a rigorous company-wide promotion process requiring executive-level technical review. Recognized for driving complex initiatives, shaping engineering practices across teams, and consistently delivering high-quality results with organizational impact.",
      "Campaigns admin tool migration: technical lead for the end-to-end migration of a critical system blocked by the MongoDB v5 deprecation. Drove the architecture, rebuilt the tool with a new framework, and updated internal services and SDKs.",
      "Google Sign-In: led the integration through shifting requirements and unclear ownership, resolving consent and age-gating edge cases and improving sign-up completion among Android users.",
      "SheerID API migration: led the move from API v0.5 to v2.0, planning the work and refactoring legacy flows, which reduced verification errors.",
    ],
    techStack: ["Nuxt", "Vue.js", "Express", "Microservices", "MongoDB"],
  },
  {
    id: "bmat",
    company: [{ name: "BMAT Music Innovators", url: "https://www.bmat.com/" }],
    logo: "/work/bmat.webp",
    jobTitle: "Tech Lead & Software Engineer",
    location: "Barcelona, Spain",
    duration: "May 2019 - April 2022",
    jobScope: [
      "Partnered with the VP to define project priorities and steer the team toward successful execution.",
      "Led the technical design and development of real-time data applications for the music industry, serving clients like record labels and music publishers.",
      "Optimized system performance to process millions of daily music usage events efficiently.",
    ],
    techStack: ["Python", "Django", "Vue.js", "ClickHouse", "Apache Airflow", "AWS"],
  },
  {
    id: "devsar",
    company: ["Devsar (Acquired by ", { name: "Ripio", url: "https://www.ripio.com/" }, ")"],
    logo: "/work/devsar.jpeg",
    jobTitle: "Full Stack Developer",
    location: "La Plata, Argentina",
    duration: "April 2016 - April 2019",
    jobScope: [
      "Delivered diverse projects, including Torchweb (a platform for molecular design) and Find Your Trainer (a fitness marketplace).",
      "Worked directly with clients to define requirements and provide tailored solutions.",
    ],
    techStack: ["Python", "Django", "Vue.js", "PostgreSQL", "GraphQL", "Stripe", "Ionic"],
  },
  {
    id: "idees",
    company: ["Idees"],
    jobTitle: "Full Stack Developer",
    location: "La Plata, Argentina",
    duration: "February 2015 - March 2016",
    jobScope: [
      "Developed multiple projects using the MEAN stack in a small team environment.",
      "Worked closely with designers and clients to deliver custom web solutions, handling both front-end and back-end development.",
    ],
    techStack: ["Node.js", "MongoDB", "AngularJS", "Express"],
  },
  {
    id: "kiuno",
    company: ["Kiuno"],
    location: "La Plata, Argentina",
    duration: "2015 - 2016",
    jobScope: [
      "Developed an online system for managing office bookings and delays, with a notification system (SMS, email, and mobile app).",
    ],
    techStack: ["Smalltalk", "Pharo", "PostgreSQL", "Twilio", "Bootstrap", "jQuery"],
  },
];
