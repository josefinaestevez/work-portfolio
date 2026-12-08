export type Author = {
  firstName: string;
  lastName: string;
  role: string;
  company: string;
};

export type FeedbackEntry = {
  id: string;
  author: Author;
  feedback: string;
  excerpt?: string;
  /** ISO date, YYYY-MM-DD */
  givenAt: string;
};

/** Plain text, or a name that links to a website. */
export type CompanyPart = string | { name: string; url: string };

export type CareerEntry = {
  /** Anchor of the entry on the About page */
  id: string;
  /** Heading of the entry, in reading order */
  company: CompanyPart[];
  logo?: string;
  jobTitle?: string;
  location: string;
  duration: string;
  jobScope: string[];
  techStack: string[];
};

export type Project = {
  title: string;
  imageUrl: string;
  description: string;
  techStack: string[];
  urlLink?: string;
  repoLink?: string;
  instagramLink?: string;
};

export type Skill = {
  name: string;
  icon?: string;
  /** Without a logo, shows a flask instead of the sparkles */
  testing?: boolean;
};

export type SkillGroup = {
  title: string;
  skills: Skill[];
};

export type Hobby = {
  title: string;
  text: string;
  image: string;
};
