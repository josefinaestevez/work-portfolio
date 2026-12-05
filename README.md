<div>
    <img src="public/favicon-bw.png" alt="favicon" width="100"/>
</div>

# Personal Portfolio Website

A personal porfolio website built with Nuxt3 and tailwindCSS

The homepage showcases selected work from NaNLABS / Machine & Folk, TIDAL,
and Veyra, plus three excerpts from the Feedback page. The About and Projects
pages provide the full career timeline and personal project list.

All pages share the editorial palette, typography, navigation, and footer
from `assets/css/tailwind.scss` and `layouts/default.vue`. Project descriptions
and links are visible on both touch and desktop.

## Technologies used

- [Nuxt 3](https://v3.nuxtjs.org/)
- [TailwindCSS](https://tailwindcss.com/)
- [Heroicons](https://vue-hero-icons.netlify.app/)
- [Eslint](https://eslint.org/)
- [SASS](https://sass-lang.com/)

## Build Setup

```bash
# install dependencies
$ npm install

# serve with hot reload at localhost:3000
$ npm run dev

# build for production and preview
$ npm run build
$ npm run start

```

## Deployment

The portfolio is published at
[josefinaestevez.github.io/work-portfolio](https://josefinaestevez.github.io/work-portfolio/).
It has no server endpoints, so GitHub Pages can serve all six pages from the
public repository on GitHub Free. The [Pages workflow](.github/workflows/pages.yml)
builds the site on pull requests and publishes `.output/public` from `master`.

To generate the same output locally:

```bash
NUXT_APP_BASE_URL=/work-portfolio/ npm run generate
```

## Lighthouse

The [Lighthouse workflow](.github/workflows/lighthouse.yml) audits all six
pages on every pull request and fails it if a score drops below the minimum:
performance 85, accessibility 95, best practices 95, SEO 95
(see [`lighthouserc.json`](lighthouserc.json)). The scores appear in the job
summary, and the full reports are attached as the `lighthouse-reports`
artifact.

To run it locally (needs Node 22.19+ and Chrome):

```bash
npm run lighthouse
```

## Tools, Resources and References

- [Favicon Generator](https://favicon.io/favicon-generator/)
- [Resume maker](https://resumake.io/)
- [Image file extension converter](https://convertio.co/jpg-webp/)
- [Coolors - Trending Color Palettes](https://coolors.co/palettes/trending)
- [How to trigger a file download when clicking an HTML button or JavaScript](https://www.geeksforgeeks.org/how-to-trigger-a-file-download-when-clicking-an-html-button-or-javascript/)
- [Stagger animation using GSAP in Vuejs | Vue animation](https://www.youtube.com/watch?v=qk7Xj4Q0IuE&ab_channel=TheDevEnv)
- [Web Design for Web Developers: Build Beautiful Websites!](https://www.udemy.com/course/web-design-secrets/)
- [Learn our UX/UI process - Real client project](https://www.youtube.com/watch?v=gRqHEjATSCE&ab_channel=Malewicz)
- [Beautiful, High-Resolution No Cost Stock Images](https://negativespace.co/)
- [15 Web Developer Portfolios to Inspire You](https://www.freecodecamp.org/news/15-web-developer-portfolios-to-inspire-you-137fb1743cae/)
- [How to create theme toggle composable](https://github.com/adityar15/nuxt3socket/blob/master/composables/useTheme.ts)
- [NuroDev Developer Portfolio](https://nuro.dev/timeline)

## Remarks

- Please remove my Google Analytic Script before using this project.
