import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Reveal from './components/Reveal'
import { BlogCard, BlogPost } from './components/BlogEntry'
import { blog, publishedEntries } from './data/blog'

const BASE = import.meta.env.BASE_URL

// Every published entry, paired with the section it belongs to.
const allEntries = blog.sections.flatMap((section) =>
  publishedEntries(section).map((entry) => ({ entry, section })),
)

function findEntry(id) {
  return allEntries.find((e) => e.entry.id === id) ?? null
}

function currentId() {
  return window.location.hash.slice(1) || null
}

export default function Blog() {
  // When the hash names an entry, that entry gets its own page; otherwise the index.
  const [id, setId] = useState(currentId)

  useEffect(() => {
    const onHash = () => {
      setId(currentId())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const match = id ? findEntry(id) : null

  return (
    <>
      <Header page="blog" />
      <main className="mx-auto max-w-3xl px-6 pt-16 pb-20 md:px-10 md:pt-24 md:pb-28">
        {match ? (
          <Reveal key={match.entry.id}>
            <BlogPost
              entry={match.entry}
              section={match.section}
              backHref="#"
            />
          </Reveal>
        ) : (
          <>
            <Reveal>
              <p className="label flex items-center gap-3 text-ink-3">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                Writing
              </p>
              <h1 className="display mt-7 text-[clamp(3rem,10vw,7rem)] text-ink">
                Blog
              </h1>
            </Reveal>

            {blog.sections.map((section) => {
              const entries = publishedEntries(section)
              return (
                <Reveal key={section.id}>
                  <section className="mt-16">
                    <h2 className="text-2xl font-semibold tracking-tight text-ink">
                      {section.title}
                    </h2>
                    <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">
                      {section.description}
                    </p>

                    <div className="mt-8">
                      {entries.length > 0 ? (
                        entries.map((entry) => (
                          <BlogCard key={entry.id} entry={entry} />
                        ))
                      ) : (
                        <div className="rounded-xl border border-dashed border-line bg-card px-6 py-10 text-center">
                          <p className="label text-ink-3">First entry coming soon</p>
                          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-2">
                            The program is underway. Week one goes up as soon as it
                            is written.
                          </p>
                        </div>
                      )}
                    </div>
                  </section>
                </Reveal>
              )
            })}
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
