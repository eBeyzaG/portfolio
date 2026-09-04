import { useState } from 'react'
import { ArrowUpRight } from './Icons'

function AppIcon({ app }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.15rem] border border-line bg-paper text-2xl font-semibold tracking-tight text-ink-2">
        {app.name.charAt(0)}
      </div>
    )
  }

  return (
    <img
      src={app.icon}
      alt=""
      width={64}
      height={64}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-16 w-16 shrink-0 rounded-[1.15rem] border border-line/80 object-cover"
    />
  )
}

export default function AppCard({ app }) {
  return (
    <article className="group relative flex w-full flex-col rounded-2xl border border-line bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_18px_40px_-24px_rgba(21,20,15,0.35)]">
      <div className="flex items-start gap-5">
        <AppIcon app={app} />
        <div className="min-w-0">
          <h3 className="text-2xl font-semibold tracking-tight text-ink">{app.name}</h3>
          <p className="label mt-1.5 text-ink-3">
            {app.category} · {app.year}
          </p>
        </div>
      </div>

      <p className="mt-6 text-base font-medium leading-snug text-ink md:min-h-[2.75rem]">
        {app.tagline}
      </p>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-2">{app.description}</p>

      <div className="mt-6 mb-6 flex flex-wrap gap-1.5">
        {app.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink-2"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto border-t border-line-2 pt-5">
        <p className="label text-ink-3">{app.platforms}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          {app.links.map((link) => (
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
      </div>
    </article>
  )
}
