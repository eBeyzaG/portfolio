import { profile } from '../data/content'
import { ArrowUpRight, MailMark } from './Icons'
import Reveal from './Reveal'

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <p className="label text-ink-3">Contact</p>
          <h2 className="display mt-4 max-w-4xl text-[clamp(2.25rem,6vw,4.25rem)] text-ink">
            Open to research and product work.
          </h2>

          <div className="mt-10 flex flex-wrap gap-3">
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

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <p className="label text-ink-3">
            © {new Date().getFullYear()} Beyza Gürer
          </p>
          <p className="label text-ink-3">{profile.location}</p>
        </div>
      </div>
    </footer>
  )
}
