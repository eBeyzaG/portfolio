import {
  experience,
  education,
  skills,
  certificates,
  languages,
} from '../data/content'
import Reveal from './Reveal'

function SectionLabel({ children }) {
  return <p className="label text-ink-3">{children}</p>
}

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-line bg-card/60"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <p className="label text-ink-3">Background</p>
          <h2 className="display mt-4 text-[clamp(2.5rem,6vw,4.25rem)] text-ink">
            About
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel>Experience</SectionLabel>
              <div className="mt-6">
                {experience.map((job) => (
                  <div key={job.org} className="border-t border-line py-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-lg font-semibold tracking-tight text-ink">
                        {job.role}
                      </h3>
                      <span className="label text-ink-3">{job.period}</span>
                    </div>
                    <p className="mt-1 text-base font-medium text-ink-2">{job.org}</p>
                    {job.points.length > 0 && (
                      <ul className="mt-4 space-y-2.5">
                        {job.points.map((point) => (
                          <li
                            key={point}
                            className="relative pl-5 text-[0.9375rem] leading-relaxed text-ink-2"
                          >
                            <span className="absolute top-[0.65em] left-0 h-1 w-1 rounded-full bg-ink-3" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-14">
                <SectionLabel>Education</SectionLabel>
                <div className="mt-6">
                  {education.map((item) => (
                    <div key={item.org} className="border-t border-line py-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="text-lg font-semibold tracking-tight text-ink">
                          {item.degree}
                        </h3>
                        <span className="label text-ink-3">{item.period}</span>
                      </div>
                      <p className="mt-1 text-base text-ink-2">
                        {item.org}
                        <span className="text-ink-3"> · {item.note}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pl-6">
            <Reveal delay={60}>
              <SectionLabel>Skills</SectionLabel>
              <div className="mt-6 space-y-7">
                {skills.map((group) => (
                  <div key={group.group} className="border-t border-line pt-5">
                    <h3 className="text-base font-semibold tracking-tight text-ink">
                      {group.group}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-line bg-paper px-2.5 py-1 text-xs font-medium text-ink-2"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-12">
                <SectionLabel>Certificates</SectionLabel>
                <div className="mt-6">
                  {certificates.map((cert) => (
                    <div key={cert.name} className="border-t border-line py-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <h3 className="text-base font-semibold tracking-tight text-ink">
                          {cert.name}
                        </h3>
                        <span className="label text-ink-3">{cert.year}</span>
                      </div>
                      <p className="mt-1 text-sm text-ink-2">{cert.org}</p>
                      <p className="mt-1 text-sm text-ink-3">{cert.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-12">
                <SectionLabel>Languages</SectionLabel>
                <dl className="mt-6">
                  {languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex items-baseline justify-between border-t border-line py-3"
                    >
                      <dt className="text-base font-medium text-ink">{lang.name}</dt>
                      <dd className="label text-ink-3">{lang.level}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
