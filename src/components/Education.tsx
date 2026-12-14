import { education } from '../data/content'
import { Section } from './Section'

export function Education() {
  return (
    <Section
      id="education"
      index="01"
      title="Education"
      alt
      headerExtra={
        <div className="mt-8 max-w-2xl">
          <h3 className="display text-2xl sm:text-3xl">{education.degree}</h3>
          <p className="mt-2 text-fg-muted">
            {education.school}
            <span className="mx-2 text-fg-subtle">·</span>
            <span className="text-sm tabular-nums">{education.period}</span>
            <span className="mx-2 text-fg-subtle">·</span>
            <span className="text-sm tabular-nums">GPA {education.gpa}</span>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-fg-muted">{education.coursework}</p>
        </div>
      }
    />
  )
}
