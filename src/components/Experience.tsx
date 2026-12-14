import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { eventSlides, experience } from '../data/content'
import { PhotoStrip } from './PhotoStrip'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <Section
      id="work"
      index="03"
      title="Work, fellowships, and training"
      standfirst="FinTech proofs of concept at Finaira.ai, UN climate-finance research, product engineering at EgyCon, then internships and programmes across mobile, computer vision, banking data science, and applied AI."
      alt
      band={<PhotoStrip slides={eventSlides} label="Training and internship photos" />}
    >
      <div className="border-t border-fg/15">
        {experience.map((role, index) => {
          const isOpen = openIndex === index

          return (
            <Reveal key={`${role.org}-${role.role}`} delay={Math.min(index, 4) * 0.04}>
              <article className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-2 py-5 text-left sm:gap-x-6 sm:py-6 lg:grid-cols-[1fr_1.15fr_auto] lg:items-baseline"
                >
                  <div className="min-w-0">
                    <h3 className="text-base leading-snug font-semibold transition-colors group-hover:text-accent sm:text-lg">
                      {role.role}
                    </h3>
                    <p className="mt-1 text-sm text-fg-muted">{role.org}</p>
                  </div>

                  <div className="flex items-center gap-3 pt-0.5 sm:gap-4 lg:col-start-3 lg:pt-0">
                    <span className="text-xs whitespace-nowrap text-fg-subtle tabular-nums">
                      {role.period}
                    </span>
                    <Plus
                      className={`size-4 shrink-0 text-fg-subtle transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                      aria-hidden
                    />
                  </div>

                  <p className="col-span-2 max-w-xl text-sm leading-relaxed text-fg-subtle lg:col-span-1 lg:col-start-2 lg:row-start-1">
                    {role.summary}
                  </p>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7">
                        <ul className="max-w-3xl space-y-2.5">
                          {role.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex gap-3 text-sm leading-relaxed text-fg-muted"
                            >
                              <span className="text-accent" aria-hidden>
                                —
                              </span>
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
