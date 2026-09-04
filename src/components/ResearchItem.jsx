import { ArrowUpRight } from './Icons'

export default function ResearchItem({ item, index }) {
  return (
    <article className="group grid gap-6 border-t border-line py-9 md:grid-cols-12 md:gap-10">
      <div className="flex items-baseline gap-4 md:col-span-3 md:flex-col md:gap-2">
        <span className="label text-ink-3">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="label text-accent">{item.type}</span>
        <span className="label text-ink-3 md:mt-auto">{item.year}</span>
      </div>

      <div className="md:col-span-9">
        <h3 className="max-w-3xl text-xl font-semibold leading-snug tracking-tight text-ink md:text-2xl">
          {item.title}
        </h3>

        <p className="mt-3 text-sm text-ink-3">
          {item.authors.map((author, i) => (
            <span key={author}>
              <span className={author === 'Beyza Gürer' ? 'font-medium text-ink' : undefined}>
                {author}
              </span>
              {i < item.authors.length - 1 ? ', ' : ''}
            </span>
          ))}
        </p>

        <p className="mt-1 text-sm text-ink-2 italic">{item.venue}</p>

        <p className="mt-5 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-2">
          {item.description}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-line bg-card px-2.5 py-1 text-xs font-medium text-ink-2"
              >
                {tag}
              </span>
            ))}
          </div>

          {item.links.length > 0 && (
            <div className="flex flex-wrap items-center gap-5 md:ml-auto">
              {item.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="-my-1.5 inline-flex items-center gap-1 py-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  <span className="link-underline">{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
