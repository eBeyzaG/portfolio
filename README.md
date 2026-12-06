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

## Writing a blog entry

The blog lives at `/portfolio/blog/` and its content is in **`src/data/blog.js`**.
It is a separate page, not a route, so deep links work without any server config.

Entries are grouped into sections (currently one: Cyber Security) and shown newest
first. To publish a new week, add an entry to that section's `entries` array:

```js
{
  id: 'week-02',
  week: 'Week 02',
  date: '15 December 2026',
  title: 'What the week was about',
  draft: false,
  body: [
    'A paragraph is just a string.',
    { heading: 'A subheading' },
    { list: ['A bullet', 'Another bullet'] },
    { quote: 'A pulled-out line.' },
    { link: { label: 'Something worth linking', href: 'https://…' } },
    {
      image: {
        src: 'blog-media/screenshot.png',  // file lives in public/blog-media/
        alt: 'What the screenshot shows, for screen readers.',
        caption: 'Optional line underneath.',
      },
    },
  ],
}
```

Screenshots go in `public/blog-media/`; reference them by the path after
`public/`. Check them before publishing: a terminal or config screenshot can
carry hostnames, public IPs or tokens you did not mean to share.

Sections collapse: the blog page shows topic headings, and clicking one reveals
its entries with the newest already open.

**`draft: true` keeps an entry off the live site.** Write it over a few days with the
flag on, then set it to `false` when it is ready. A section with no published entries
shows a "first entry coming soon" state rather than an empty page.

To start a second topic, add another object to `blog.sections` with its own `id`,
`title`, `description` and `entries`.

## Structure

```
index.html             home page
blog/index.html        blog page
src/
  data/content.js      home page content
  data/blog.js         blog sections and entries
  App.jsx              home page
  Blog.jsx             blog page
  components/
    Header.jsx         sticky nav, shared (page="home" | "blog")
    Hero.jsx           name, intro, stats
    Work.jsx           Apps / Research tabs
    AppCard.jsx        app card
    ResearchItem.jsx   publication entry
    BlogEntry.jsx      blog entry and its body renderer
    About.jsx          experience, education, skills, languages
    Footer.jsx         contact, shared
    Reveal.jsx         scroll-in animation wrapper
    Icons.jsx          inline SVG icons
  index.css            Tailwind theme tokens and base styles
```
