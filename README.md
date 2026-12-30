# Cletus Ntsoereng

A Next.js portfolio with a Sanity Studio at `/studio` and a Formspree contact form.

## Local development

Use Node.js 22.21 or newer and npm. Run `npm ci` followed by `npm run dev`, then open [localhost:3000](http://localhost:3000).

Use `npm run lint` to check the code. Run `npm run build` to generate the production site, then `npm start` to preview the build.

## Portfolio content

- Edit the profile, biography, skills, social links and optional résumé in Sanity Studio. The homepage introduction lives in `src/app/(site)/page.tsx`. The homepage portrait uses `public/img/cletus-1-cutout.webp`, a transparent cutout of `public/img/cletus-1.jpeg`.
- Select **Prioritise on homepage** on up to two projects to feature them. The homepage shows the first two entries, with featured projects first and the oldest entry first within each group. All published projects with a slug appear on `/projects`.
- Edit a project's tagline to update its summary on the project list and detail page. The original short labels have expanded summaries in `src/sanity/utils/portfolio.ts`.
- Pages refresh from Sanity up to once an hour. If Sanity cannot be reached, the site can render a shorter local copy of the published portfolio from `src/sanity/utils/portfolio.ts`. Keep that copy and its images current when retiring projects.
- The general link preview is `public/img/social-card.png`. Individual project links use their own cover images.
