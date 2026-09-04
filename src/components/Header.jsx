import { useEffect, useState } from 'react'
import { profile } from '../data/content'

const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
          href="#top"
          className="label inline-flex min-h-11 min-w-0 items-center truncate text-ink transition-colors hover:text-accent"
          aria-label="Back to top"
        >
          Beyza Gürer
        </a>

        <nav className="flex shrink-0 items-center gap-4 sm:gap-6 md:gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="label inline-flex min-h-11 items-center text-ink-3 transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="label hidden min-h-11 items-center text-ink-3 transition-colors hover:text-ink sm:inline-flex"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  )
}
