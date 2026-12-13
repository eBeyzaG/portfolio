import { ArrowUpRight } from './Icons'

const BASE = import.meta.env.BASE_URL

export default function ProjectCard({ project }) {
  return (
    <article className="group relative flex w-full flex-col rounded-2xl border border-line bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_18px_40px_-24px_rgba(21,20,15,0.35)]">
      <p className="label text-ink-3">
        {project.year ? `${project.context} · ${project.year}` : project.context}
      </p>
      <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-ink">
        {project.name}
      </h3>
      {project.description && (
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-2">
          {project.description}
        </p>
      )}

      <div className="mt-6 mb-6 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink-2"
          >
            {tag}
          </span>
        ))}
      </div>

      {project.links.length > 0 && (
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line-2 pt-5">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.internal ? `${BASE}${link.href}` : link.href}
              {...(link.internal ? {} : { target: '_blank', rel: 'noreferrer noopener' })}
              className="-my-1.5 inline-flex items-center gap-1 py-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              <span className="link-underline">{link.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      )}
    </article>
  )
}
