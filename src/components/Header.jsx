import { useEffect, useState } from 'react'
import { profile } from '../data/content'

const BASE = import.meta.env.BASE_URL

// `page` is 'home' or 'blog'. In-page anchors only work on the home page, so
// from the blog we point them back at the home document.
function navItems(page) {
  const home = page === 'home' ? '' : BASE
  return [
    { id: 'work', label: 'Work', href: `${home}#work` },
    { id: 'about', label: 'About', href: `${home}#about` },
    { id: 'blog', label: 'Blog', href: `${BASE}blog/` },
    // The footer carries id="contact" on both pages, so this stays local.
    { id: 'contact', label: 'Contact', href: '#contact', smOnly: true },
  ]
}

export default function Header({ page = 'home' }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const items = navItems(page)

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-line bg-paper/85 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 md:px-10">
        <a
          href={page === 'home' ? '#top' : BASE}
          className="label inline-flex min-h-11 min-w-0 items-center truncate text-ink transition-colors hover:text-accent"
          aria-label={page === 'home' ? 'Back to top' : 'Back to home'}
        >
          Beyza Gürer
        </a>

        <nav className="flex shrink-0 items-center gap-4 sm:gap-6 md:gap-8">
          {items.map((item) => {
            const isCurrent = item.id === page
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isCurrent ? 'page' : undefined}
                className={`label min-h-11 items-center transition-colors hover:text-ink ${
                  isCurrent ? 'text-ink' : 'text-ink-3'
                } ${item.smOnly ? 'hidden sm:inline-flex' : 'inline-flex'}`}
              >
                {item.label}
              </a>
            )
          })}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="label hidden min-h-11 items-center text-ink-3 transition-colors hover:text-ink md:inline-flex"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  )
}
