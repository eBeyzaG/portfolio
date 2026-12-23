import { ArrowUpRight, ArrowLeft } from './Icons'

const BASE = import.meta.env.BASE_URL

// Turns bare URLs inside a paragraph into links, leaving the text untouched.
function linkify(text) {
  return text.split(/(https?:\/\/[^\s,)]+)/g).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noreferrer noopener"
        className="link-underline font-medium text-ink transition-colors hover:text-accent"
      >
        {part.replace(/^https?:\/\//, '')}
      </a>
    ) : (
      part
    ),
  )
}

// Renders one entry's body array (paragraphs, headings, lists, quotes, images, links).
export function Body({ body }) {
  return (
    <div className="space-y-4">
      {body.map((item, i) => {
        if (typeof item === 'string') {
          return (
            <p key={i} className="max-w-2xl leading-relaxed text-ink-2">
              {linkify(item)}
            </p>
          )
        }
        if (item.heading) {
          return (
            <h2
              key={i}
              className="pt-4 text-lg font-semibold tracking-tight text-ink"
            >
              {item.heading}
            </h2>
          )
        }
        if (item.list) {
          return (
            <ul key={i} className="max-w-2xl space-y-2">
              {item.list.map((li) => (
                <li key={li} className="relative pl-5 leading-relaxed text-ink-2">
                  <span className="absolute top-[0.7em] left-0 h-1 w-1 rounded-full bg-ink-3" />
                  {li}
                </li>
              ))}
            </ul>
          )
        }
        if (item.quote) {
          return (
            <blockquote
              key={i}
              className="max-w-2xl border-l-2 border-accent pl-5 leading-relaxed text-ink italic"
            >
              {item.quote}
            </blockquote>
          )
        }
        if (item.image) {
          return (
            <figure key={i} className="max-w-3xl pt-2">
              <img
                src={BASE + item.image.src}
                alt={item.image.alt || ''}
                loading="lazy"
                className="w-full rounded-lg border border-line"
              />
              {item.image.caption && (
                <figcaption className="mt-3 text-sm leading-relaxed text-ink-3">
                  {item.image.caption}
                </figcaption>
              )}
            </figure>
          )
        }
        if (item.link) {
          return (
            <a
              key={i}
              href={item.link.href}
              target="_blank"
              rel="noreferrer noopener"
              className="-my-1.5 inline-flex items-center gap-1 py-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              <span className="link-underline">{item.link.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )
        }
        return null
      })}
    </div>
  )
}

// A short excerpt: the first plain-string paragraph, trimmed.
function excerpt(body) {
  const first = body.find((b) => typeof b === 'string')
  if (!first) return ''
  return first.length > 180 ? `${first.slice(0, 177).trimEnd()}…` : first
}

// A clickable card in the blog index. Links to the entry's own page (#id).
export function BlogCard({ entry }) {
  return (
    <a
      href={`#${entry.id}`}
      className="group block border-t border-line py-7 transition-colors"
    >
      <div className="flex items-center gap-3">
        <span className="label text-accent">{entry.week}</span>
        {entry.date && <span className="label text-ink-3">· {entry.date}</span>}
      </div>
      <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent md:text-2xl">
        {entry.title}
      </h3>
      <p className="mt-2 max-w-2xl leading-relaxed text-ink-2">{excerpt(entry.body)}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ink">
        <span className="link-underline">Read entry</span>
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </a>
  )
}

// A single entry shown on its own, with a link back to the index.
export function BlogPost({ entry, section, backHref }) {
  return (
    <article>
      <a
        href={backHref}
        className="group inline-flex items-center gap-2 text-sm font-medium text-ink-3 transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
        All entries
      </a>

      <div className="mt-8 flex items-center gap-3">
        <span className="label text-accent">{entry.week}</span>
        {entry.date && <span className="label text-ink-3">· {entry.date}</span>}
        {section && <span className="label text-ink-3">· {section.title}</span>}
      </div>

      <h1 className="display mt-4 max-w-3xl text-[clamp(2rem,5vw,3.25rem)] text-ink">
        {entry.title}
      </h1>

      <div className="mt-10 border-t border-line pt-8">
        <Body body={entry.body} />
      </div>

      <div className="mt-14 border-t border-line pt-8">
        <a
          href={backHref}
          className="group inline-flex items-center gap-2 text-sm font-medium text-ink-3 transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          All entries
        </a>
      </div>
    </article>
  )
}
