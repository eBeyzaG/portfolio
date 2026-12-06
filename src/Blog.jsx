import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Reveal from './components/Reveal'
import BlogEntry from './components/BlogEntry'
import { Chevron } from './components/Icons'
import { blog, publishedEntries } from './data/blog'

function Section({ section }) {
  const entries = publishedEntries(section)
  const [open, setOpen] = useState(false)
  // Newest entry opens with the section; the rest stay collapsed.
  const [openEntry, setOpenEntry] = useState(entries[0]?.id ?? null)

  const panelId = `section-${section.id}`

  return (
    <section id={section.id} className="scroll-mt-24 border-t border-ink">
      <h2>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full items-center gap-5 py-7 text-left"
        >
          <span className="display flex-1 text-[clamp(1.875rem,4.5vw,2.75rem)] text-ink transition-colors group-hover:text-accent">
            {section.title}
          </span>
          <span className="label shrink-0 text-ink-3">
            {entries.length === 0
              ? 'Soon'
              : entries.length === 1
                ? '1 entry'
                : `${entries.length} entries`}
          </span>
          <Chevron
            className={`h-6 w-6 shrink-0 text-ink-3 transition-transform duration-300 group-hover:text-ink ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>
      </h2>

      <div id={panelId} hidden={!open} className="pb-10">
        <p className="max-w-2xl pb-8 text-base leading-relaxed text-ink-2">
          {section.description}
        </p>

        {entries.length > 0 ? (
          entries.map((entry) => (
            <BlogEntry
              key={entry.id}
              entry={entry}
              open={openEntry === entry.id}
              onToggle={() =>
                setOpenEntry((cur) => (cur === entry.id ? null : entry.id))
              }
            />
          ))
        ) : (
          <div className="rounded-xl border border-dashed border-line bg-card px-6 py-10 text-center">
            <p className="label text-ink-3">First entry coming soon</p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-2">
              The program is underway. Week one goes up as soon as it is
              written.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default function Blog() {
  return (
    <>
      <Header page="blog" />
      <main className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:px-10 md:pt-24 md:pb-28">
        <Reveal>
          <p className="label flex items-center gap-3 text-ink-3">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            Writing
          </p>
          <h1 className="display mt-7 mb-12 text-[clamp(3rem,10vw,7rem)] text-ink md:mb-16">
            Blog
          </h1>
        </Reveal>

        {blog.sections.map((section) => (
          <Reveal key={section.id}>
            <Section section={section} />
          </Reveal>
        ))}
      </main>
      <Footer />
    </>
  )
}
