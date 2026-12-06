import { ArrowUpRight, Chevron } from './Icons'

const BASE = import.meta.env.BASE_URL

function Body({ body }) {
  return (
    <div className="space-y-4 pt-1 pb-8">
      {body.map((item, i) => {
        if (typeof item === 'string') {
          return (
            <p key={i} className="max-w-2xl leading-relaxed text-ink-2">
              {item}
            </p>
          )
        }
        if (item.heading) {
          return (
            <h4
              key={i}
              className="pt-2 text-base font-semibold tracking-tight text-ink"
            >
              {item.heading}
            </h4>
          )
        }
        if (item.list) {
          return (
            <ul key={i} className="max-w-2xl space-y-2">
              {item.list.map((li) => (
                <li
                  key={li}
                  className="relative pl-5 leading-relaxed text-ink-2"
                >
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

export default function BlogEntry({ entry, open, onToggle }) {
  const panelId = `entry-${entry.id}`

  return (
    <article id={entry.id} className="scroll-mt-24 border-t border-line">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full items-start gap-4 py-6 text-left"
        >
          <span className="flex shrink-0 flex-col gap-1 pt-1 md:w-40">
            <span className="label text-accent">{entry.week}</span>
            {entry.date && <span className="label text-ink-3">{entry.date}</span>}
          </span>

          <span className="flex-1 text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-accent md:text-xl">
            {entry.title}
          </span>

          <Chevron
            className={`mt-1 h-5 w-5 shrink-0 text-ink-3 transition-transform duration-300 group-hover:text-ink ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>
      </h3>

      <div id={panelId} hidden={!open} className="md:pl-44">
        <Body body={entry.body} />
      </div>
    </article>
  )
}
