import { skillGroups } from '../data/content'
import { getIcon } from '../lib/icons'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Skills() {
  return (
    <Section
      id="toolkit"
      index="05"
      title="The toolkit, <em>in rough order of use</em>"
      standfirst="Agentic AI, retrieval, and Python engineering lead. The rest is what a decade of side quests looks like written down."
      alt
    >
      {/* Definition-list rows with hairline rules: closer to a printed index
          than to a set of feature cards. */}
      <dl className="border-t border-fg/15 comic:space-y-3 comic:border-t-0">
        {skillGroups.map((group, index) => {
          const Icon = getIcon(group.icon)
          return (
            <Reveal key={group.area} delay={Math.min(index, 6) * 0.03}>
              <div className="grid gap-x-8 gap-y-3 border-b border-border py-6 lg:grid-cols-[auto_16rem_1fr] panel comic:border-b-3 comic:p-5">
                <Icon className="size-4 text-accent lg:mt-1" aria-hidden />
                <dt className="font-semibold comic:font-comic comic:text-xl comic:tracking-wide">
                  {group.area}
                </dt>
                <dd className="flex flex-wrap gap-x-3 gap-y-1.5 lg:col-start-3 comic:gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-sm text-fg-muted comic:border-2 comic:border-ink comic:bg-accent-soft comic:px-1.5 comic:py-0.5 comic:text-xs comic:font-bold comic:text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            </Reveal>
          )
        })}
      </dl>
    </Section>
  )
}
