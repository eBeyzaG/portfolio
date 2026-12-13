import { apps, research, projects, tracks } from '../data/content'
import AppCard from './AppCard'
import ProjectCard from './ProjectCard'
import ResearchItem from './ResearchItem'
import Reveal from './Reveal'

const inTrack = (track) => (item) => track === 'all' || item.tracks.includes(track)

const allBlurb =
  'Research, shipped apps and smaller projects across four areas. Pick one to narrow it down.'

export default function Work({ active, onChange }) {
  const filters = [
    {
      id: 'all',
      label: 'All',
      count: apps.length + research.length + projects.length,
    },
    ...tracks.map((t) => ({
      id: t.id,
      label: t.label,
      count: [...apps, ...research, ...projects].filter(inTrack(t.id)).length,
    })),
  ]

  const track = tracks.find((t) => t.id === active)
  const shownResearch = research.filter(inTrack(active))
  const shownProjects = projects.filter(inTrack(active))
  const shownApps = apps.filter(inTrack(active))

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-16 px-6 py-20 md:px-10 md:py-28">
      <Reveal>
        <p className="label text-ink-3">Selected work</p>
        <h2 className="display mt-4 text-[clamp(2.5rem,6vw,4.25rem)] text-ink">
          {track ? track.label : 'Everything'}
        </h2>

        <div
          role="tablist"
          aria-label="Filter work by area"
          className="mt-8 flex flex-wrap gap-1 rounded-3xl border border-line bg-card p-1 sm:inline-flex sm:rounded-full"
        >
          {filters.map((f) => {
            const isActive = active === f.id
            return (
              <button
                key={f.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls="work-panel"
                onClick={() => onChange(f.id)}
                className={`flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 sm:px-5 ${
                  isActive ? 'bg-ink text-paper' : 'text-ink-2 hover:bg-paper hover:text-ink'
                }`}
              >
                {f.label}
                <span
                  className={`font-mono text-[0.6875rem] ${isActive ? 'text-paper/60' : 'text-ink-3'}`}
                >
                  {f.count}
                </span>
              </button>
            )
          })}
        </div>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-2">
          {track ? track.blurb : allBlurb}
        </p>
      </Reveal>

      <div id="work-panel" role="tabpanel" className="mt-14 space-y-16">
        {shownResearch.length > 0 && (
          <div>
            <p className="label text-ink-3">Research</p>
            <div className="mt-4 border-b border-line">
              {shownResearch.map((item, i) => (
                <Reveal key={item.id} delay={i * 90}>
                  <ResearchItem item={item} index={i} />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {shownProjects.length > 0 && (
          <div>
            <p className="label text-ink-3">Projects</p>
            <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {shownProjects.map((project, i) => (
                <Reveal key={project.id} delay={i * 90} className="flex">
                  <div className="flex w-full">
                    <ProjectCard project={project} />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {shownApps.length > 0 && (
          <div>
            <p className="label text-ink-3">Apps</p>
            <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {shownApps.map((app, i) => (
                <Reveal key={app.id} delay={i * 90} className="flex">
                  <div className="flex w-full">
                    <AppCard app={app} />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
