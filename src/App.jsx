import { useEffect, useState } from 'react'
import { tracks } from './data/content'
import Header from './components/Header'
import Hero from './components/Hero'
import Work from './components/Work'
import About from './components/About'
import Footer from './components/Footer'

const trackIds = tracks.map((t) => t.id)

// A track's id doubles as a URL hash (#security), so a CV can link straight to it.
function trackFromHash() {
  const id = window.location.hash.slice(1)
  return trackIds.includes(id) ? id : null
}

export default function App() {
  const [track, setTrack] = useState(() => trackFromHash() ?? 'cv')

  useEffect(() => {
    const scrollToWork = () =>
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })

    if (trackFromHash()) requestAnimationFrame(scrollToWork)

    const onHash = () => {
      const id = trackFromHash()
      if (id) {
        setTrack(id)
        scrollToWork()
      }
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const changeTrack = (id) => {
    setTrack(id)
    const hash = id === 'all' ? '#work' : `#${id}`
    window.history.replaceState(null, '', hash)
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work active={track} onChange={changeTrack} />
        <About />
      </main>
      <Footer />
    </>
  )
}
