# Raphael Cordon portfolio

React implementation of the one-page portfolio direction: framed dark layout, restrained cool-blue accents, animated abstract light, and equal visibility for project delivery and software development.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The build renders the React page to static HTML in `dist/`; the public page does not ship a JavaScript runtime because its interactions are standard links and CSS. Azure Static Web Apps can publish this folder; the deployment workflow can be added once the repository and Azure app are ready. The output folder follows Vite's standard static deployment layout.

## Content and assets to confirm before publication

- Confirm the employment dates, especially the Sefit end date, because the supplied CVs differ.
- Confirm the exact IOC project context and whether the e-commerce responsibilities may be described publicly.
- Review the Gradivo project description and technology list.
- Add the Gradivo SVG at `public/projects/gradivo-logo.svg`; then set the project thumbnail to `/projects/gradivo-logo.svg` in `src/App.jsx`.
- Add the supplied list of past projects so the visible cards can be curated.
- Confirm the selected German course levels and Balta.io course names, then add certificate links.
- Review all reference-informed summaries for accuracy and approval.
- Create a final social preview image and add `og:image` / `twitter:image` metadata.

The page has no public email address or phone number. LinkedIn and GitHub are the only contact/profile links. Project links open in a new tab. The page remains local; no Azure resources or deployment settings have been changed.
