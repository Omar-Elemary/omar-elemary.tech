import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projectTags, projects } from '../data/content'
import type { ProjectTag } from '../data/content'
import { useStyleMode } from '../lib/styleMode'
import { MediaFrame } from './MediaFrame'
import { Reveal } from './Reveal'
import { Section } from './Section'

const filters: Array<ProjectTag | 'Everything'> = ['Everything', ...projectTags]

export function Projects() {
  const { isComic } = useStyleMode()
  const [active, setActive] = useState<ProjectTag | 'Everything'>('Everything')

  const visible = useMemo(
    () => (active === 'Everything' ? projects : projects.filter((p) => p.tags.includes(active))),
    [active],
  )

  return (
    <Section
      id="projects"
      index="04"
      title="Things I built, and <em>why they were hard</em>"
      standfirst="Multi-agent orchestration, evidence-grounded reporting, deep-learning pipelines, and shipped product features. Sources are on GitHub where the repo is public."
    >
      <Reveal>
        <div
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
          role="group"
          aria-label="Filter projects"
        >
          {filters.map((filter) => {
            const isActive = active === filter
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                aria-pressed={isActive}
                className={`min-h-10 text-sm transition-colors comic:font-comic comic:text-xl ${
                  isActive
                    ? 'font-semibold text-accent underline decoration-accent decoration-1 underline-offset-4'
                    : 'text-fg-subtle hover:text-fg'
                }`}
              >
                {filter}
              </button>
            )
          })}
        </div>
      </Reveal>

      {/* An indexed editorial list. Each entry is a full-width row, so the
          section does not read as another grid of identical tiles. */}
      <motion.ol layout className="mt-10 border-t border-fg/15 comic:space-y-5 comic:border-t-0">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, index) => {
            const href = project.url ?? project.liveUrl
            const Row = href ? 'a' : 'div'

            return (
              <motion.li
                key={project.name}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="border-b border-border panel comic:border-b-3"
              >
                <Row
                  {...(href
                    ? { href, target: '_blank', rel: 'noreferrer' }
                    : {})}
                  className="group block py-8 transition-colors hover:bg-surface comic:p-6 comic:hover:bg-surface-hover"
                >
                  <div
                    className={`grid items-start gap-x-8 gap-y-4 ${
                      project.image
                        ? 'lg:grid-cols-[auto_16rem_minmax(0,1fr)]'
                        : 'lg:grid-cols-[auto_minmax(0,1fr)]'
                    }`}
                  >
                    <span className="text-xs text-fg-subtle tabular-nums lg:w-12 lg:pt-2 comic:font-comic comic:text-lg comic:whitespace-nowrap comic:text-accent lg:comic:w-24">
                      {isComic
                        ? `No. ${String(index + 1).padStart(2, '0')}`
                        : String(index + 1).padStart(2, '0')}
                    </span>

                    {project.image ? (
                      <MediaFrame src={project.image} kind="screenshot" />
                    ) : null}

                    <div>
                      <h3 className="display flex flex-wrap items-baseline gap-x-3 text-xl sm:text-3xl">
                        <span className="transition-colors group-hover:text-accent">
                          {project.name}
                        </span>
                        <span className="text-sm text-fg-subtle tabular-nums">{project.year}</span>
                        {project.url || project.liveUrl ? (
                          <ArrowUpRight className="size-4 self-center text-fg-subtle transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" />
                        ) : (
                          <span className="self-center text-[0.7rem] tracking-wide text-fg-subtle uppercase">
                            private
                          </span>
                        )}
                      </h3>
                      <p className="mt-2 text-sm text-accent italic comic:font-bold comic:not-italic">
                        {project.tagline}
                      </p>
                      <p className="mt-4 leading-relaxed text-fg-muted comic:text-fg">
                        {project.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 comic:gap-x-2">
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="font-mono text-[0.7rem] text-fg-subtle comic:border-2 comic:border-ink comic:bg-accent-soft comic:px-1.5 comic:py-0.5 comic:font-sans comic:text-[0.7rem] comic:font-bold comic:text-ink"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Row>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ol>
    </Section>
  )
}
