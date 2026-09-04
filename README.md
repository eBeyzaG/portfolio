# Portfolio

Personal site for Beyza Gürer. Computer vision research and mobile apps.

Live at **https://ebeyzag.github.io/portfolio**

## Stack

- Vite + React 19
- Tailwind CSS v4 (via `@tailwindcss/vite`, configured in `src/index.css`)
- Deployed to GitHub Pages with `gh-pages`

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Deploying

```bash
npm run deploy
```

This builds the site and pushes `dist/` to the `gh-pages` branch. The repository's
Pages source must be set to the `gh-pages` branch, root folder.

The `base` path in `vite.config.js` is `/portfolio/` because the site is served from
a project subpath. If the site moves to a custom domain or a user page, set `base` to
`'/'`.

## Editing content

All content lives in **`src/data/content.js`**: profile, apps, research, experience,
education, skills, certificates and languages. Nothing else needs to be touched to add
a new app or publication.

To add an app, append to the `apps` array:

```js
{
  id: 'slug',
  name: 'App name',
  tagline: 'One line on what it does',
  category: 'Education',
  year: '2026',
  icon: 'https://…/512x512bb.jpg',   // App Store artwork URL
  description: 'A short paragraph.',
  tags: ['React Native', 'iOS'],
  platforms: 'iOS 17.0+',
  links: [{ label: 'App Store', href: '…' }],
}
```

App icons are loaded from Apple's CDN. If a URL ever breaks, the card falls back to a
typographic tile automatically, or drop a local image into `public/` and reference it
as `./icon.png`.

To add a publication, append to the `research` array with `type`, `title`, `authors`,
`venue`, `year`, `description`, `tags` and `links`.

## Structure

```
src/
  data/content.js      all site content
  components/
    Header.jsx         sticky nav
    Hero.jsx           name, intro, stats
    Work.jsx           Apps / Research tabs
    AppCard.jsx        app card
    ResearchItem.jsx   publication entry
    About.jsx          experience, education, skills, languages
    Footer.jsx         contact
    Reveal.jsx         scroll-in animation wrapper
    Icons.jsx          inline SVG icons
  index.css            Tailwind theme tokens and base styles
```
