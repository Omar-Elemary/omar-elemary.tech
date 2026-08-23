import { focusAreas, pipeline, principles } from '../data/content'
import { getIcon } from '../lib/icons'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Approach() {
  return (
    <Section
      id="approach"
      index="02"
      title="How I build agentic systems"
      standfirst="These six steps are how I take a goal from a prompt to something you can check, repeat, and put in front of a user."
    >
      {/* Six sequential panels, which is exactly how a comic page reads. */}
      <Reveal>
        <ol className="grid grid-cols-2 border-t border-l border-border sm:grid-cols-3 lg:grid-cols-6 comic:gap-3 comic:border-0">
          {pipeline.map((step, index) => (
            <li
              key={step}
              className="group border-r border-b border-border p-3 transition-colors hover:bg-surface sm:p-4 panel comic:border-b-3"
            >
              <span className="block text-xs font-semibold text-accent tabular-nums comic:font-comic comic:text-lg">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="mt-2 block text-sm leading-snug font-medium comic:font-bold comic:uppercase">
                {step}
              </span>
            </li>
          ))}
        </ol>
      </Reveal>

      {/* Alternating rows rather than a symmetric card grid. */}
      <div className="mt-16 divide-y divide-border border-t border-b border-border comic:space-y-4 comic:divide-y-0 comic:border-0">
        {focusAreas.map((area, index) => {
          const Icon = getIcon(area.icon)
          return (
            <Reveal key={area.title} delay={index * 0.05}>
              <article className="grid items-start gap-x-8 gap-y-3 py-7 sm:grid-cols-[auto_1fr] lg:grid-cols-[auto_20rem_1fr] panel comic:p-6">
                <Icon className="size-5 text-accent sm:mt-1" aria-hidden />
                <h3 className="text-lg leading-snug font-semibold text-balance comic:font-comic comic:text-2xl comic:tracking-wide">
                  {area.title}
                </h3>
                <p className="max-w-2xl leading-relaxed text-fg-muted sm:col-start-2 lg:col-start-3 comic:font-bold comic:text-fg">
                  {area.body}
                </p>
              </article>
            </Reveal>
          )
        })}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-16 max-w-3xl">
          <p className="label">Opinions I hold loosely, but hold</p>
          <ul className="mt-6 space-y-5 comic:space-y-8">
            {principles.map((principle) => (
              <li key={principle} className="border-l-2 border-accent pl-5 comic:border-l-0 comic:pl-0">
                <p className="display text-xl leading-snug text-balance sm:text-2xl bubble comic:px-5 comic:py-4 comic:text-2xl">
                  {principle}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}
