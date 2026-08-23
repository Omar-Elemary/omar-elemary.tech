import { extracurricularSlides, leadership } from '../data/content'
import { PhotoStrip } from './PhotoStrip'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Extracurricular() {
  return (
    <Section
      id="extracurricular"
      index="07"
      title="Extracurricular"
      standfirst="Leadership roles outside internships: employer relations, event operations, and organisational data."
      alt
      band={<PhotoStrip slides={extracurricularSlides} label="Extracurricular photos" />}
    >
      <div className="grid gap-10 lg:grid-cols-2">
        {leadership.map((role, index) => (
          <Reveal key={role.org} delay={index * 0.05}>
            <article className="h-full border-t border-fg/15 pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-semibold">{role.role}</h3>
                <span className="text-xs text-fg-subtle tabular-nums">{role.period}</span>
              </div>
              <p className="mt-1 text-sm text-fg-muted">{role.org}</p>
              <ul className="mt-4 space-y-2">
                {role.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                    <span className="text-accent" aria-hidden>
                      —
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
