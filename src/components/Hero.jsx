import { profile, apps, research } from '../data/content'
import { ArrowUpRight, MailMark } from './Icons'
import Reveal from './Reveal'

const stats = [
  { value: String(research.length), label: 'Papers' },
  { value: String(apps.length), label: 'Apps' },
  { value: 'MSc', label: 'Degree' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--color-line-2) 1px, transparent 1px)',
          backgroundSize: '96px 100%',
          maskImage: 'linear-gradient(to bottom, black, transparent 78%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 78%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-16 md:px-10 md:pt-32 md:pb-24">
        <Reveal>
          <p className="label flex items-center gap-3 text-ink-3">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            {profile.location}
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="display mt-7 text-[clamp(3.25rem,13vw,9.5rem)] text-ink">
            Beyza
            <br />
            <span className="text-ink-2">Gürer</span>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-10 grid gap-10 border-t border-line pt-10 md:grid-cols-12 md:gap-12">
            <p className="label text-ink-3 md:col-span-4">
              Computer vision
              <br />
              researcher &amp; developer
            </p>
            <p className="max-w-2xl text-lg leading-relaxed text-ink-2 md:col-span-8 md:text-xl">
              {profile.intro}
            </p>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              <MailMark className="h-4 w-4" />
              {profile.email}
            </a>
            {profile.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={320}>
          <dl className="mt-14 grid max-w-md grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-card px-4 py-5 sm:px-5">
                <dt className="label text-ink-3">{stat.label}</dt>
                <dd className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
