import { useState } from 'react'
import { apps, research } from '../data/content'
import AppCard from './AppCard'
import ResearchItem from './ResearchItem'
import Reveal from './Reveal'

const tabs = [
  { id: 'research', label: 'Research', count: research.length },
  { id: 'apps', label: 'Apps', count: apps.length },
]

const blurbs = {
  apps: 'Products I design, build and publish end to end, from the model on the device to the App Store listing.',
  research:
    'Peer-reviewed work on deep learning for post-disaster remote sensing, and the thesis it grew out of.',
}

export default function Work() {
  const [active, setActive] = useState('research')

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <Reveal>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-ink-3">Selected work</p>
            <h2 className="display mt-4 text-[clamp(2.5rem,6vw,4.25rem)] text-ink">
              {active === 'apps' ? 'Apps' : 'Research'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Work categories"
            className="inline-flex w-fit shrink-0 gap-1 self-start rounded-full border border-line bg-card p-1 md:self-auto"
          >
            {tabs.map((tab) => {
              const isActive = active === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActive(tab.id)}
                  className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? 'bg-ink text-paper'
                      : 'text-ink-2 hover:bg-paper hover:text-ink'
                  }`}
                >
                  {tab.label}
                  <span
                    className={`font-mono text-[0.6875rem] ${
                      isActive ? 'text-paper/60' : 'text-ink-3'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-2">
          {blurbs[active]}
        </p>
      </Reveal>

      <div className="mt-14">
        {active === 'apps' ? (
          <div
            id="panel-apps"
            role="tabpanel"
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {apps.map((app, i) => (
              <Reveal key={app.id} delay={i * 90} className="flex">
                <div className="flex w-full">
                  <AppCard app={app} />
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <div id="panel-research" role="tabpanel" className="border-b border-line">
            {research.map((item, i) => (
              <Reveal key={item.id} delay={i * 90}>
                <ResearchItem item={item} index={i} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
