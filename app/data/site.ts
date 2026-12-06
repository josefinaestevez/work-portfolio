// Identity, links and SEO defaults. nuxt.config.ts imports this file too, so
// keep it free of `~` aliases and auto-imports.
const firstName = "Josefina";
const lastName = "Estevez";
const name = `${firstName} ${lastName}`;
const role = "Senior Software Engineer";
const city = "Barcelona";
const location = `${city}, Spain`;
const summary = `Personal Portfolio Website. Hi, I am ${name}. I'm a ${role} based in ${location}, building AI products and product-driven web applications.`;
/** `%s` is the page title */
const titleTemplate = "Web Developer Portfolio | %s";
const pageTitle = (page: string) => titleTemplate.replace("%s", page);

export const site = {
  firstName,
  lastName,
  name,
  role,
  city,
  location,
  email: "josefinaestevez91@gmail.com",
  /** Title of the home page, and the site name when sharing */
  title: pageTitle(name),
  titleTemplate,
  pageTitle,
  summary,
  description: `${summary} Check out my experience and projects.`,
  links: {
    linkedin: "https://www.linkedin.com/in/josefinaestevez/",
    github: "https://github.com/josefinaestevez",
    instagram: "https://www.instagram.com/jochi.estevez/",
  },
};
