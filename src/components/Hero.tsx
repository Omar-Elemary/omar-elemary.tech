import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { comic, heroFacts, profile } from '../data/content'
import { useStyleMode } from '../lib/styleMode'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { Portrait } from './Portrait'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const { isComic } = useStyleMode()

  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section className="relative pt-24 sm:pt-32 lg:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {isComic ? (
          <motion.div
            {...rise(0)}
            className="mb-8 flex flex-wrap items-center justify-between gap-3 border-y-3 border-ink py-2"
          >
            <span className="font-comic text-xl tracking-wide">{comic.coverLine}</span>
            <span className="font-comic text-xl text-accent">{comic.issue}</span>
          </motion.div>
        ) : null}

        <div className="grid items-center gap-6 sm:gap-12 lg:grid-cols-[minmax(0,1.35fr)_26rem] lg:gap-16">
          <div className="min-w-0">
            <motion.p {...rise(0)} className="label">
              {isComic ? comic.kicker : `${profile.name} — ${profile.role}`}
            </motion.p>

            <motion.h1
              {...rise(0.08)}
              className="display mt-4 text-[2.15rem] text-balance sm:mt-6 sm:text-5xl lg:text-[4.25rem] comic:lg:text-[5.5rem]"
              dangerouslySetInnerHTML={{ __html: profile.headline }}
            />

            {isComic ? (
              /* Narration box, the yellow caption every silver-age page opens with. */
              <motion.p
                {...rise(0.14)}
                className="panel mt-8 max-w-xl bg-accent-soft px-4 py-3 text-sm leading-snug font-bold text-ink uppercase"
              >
                {comic.heroCaption}
              </motion.p>
            ) : (
              <motion.p
                {...rise(0.16)}
                className="mt-8 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg"
              >
                {profile.pitch}
              </motion.p>
            )}

            <motion.div {...rise(0.24)} className="mt-8 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2 bg-fg px-5 py-3.5 text-sm font-semibold text-bg transition-colors hover:bg-accent hover:text-accent-fg sm:py-3 panel comic:bg-accent comic:font-comic comic:text-xl comic:text-accent-fg comic:hover:bg-pop comic:hover:text-ink"
              >
                Start a conversation
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={profile.resume}
                download
                className="link self-center text-sm font-semibold text-fg-muted hover:text-fg sm:self-auto comic:font-comic comic:text-xl"
              >
                Or read the resume
              </a>
            </motion.div>
          </div>

          {/* Portrait: an inked panel with action lines, halftone screen, and a
              speech balloon in comic mode; a plain framed photo otherwise. */}
          <motion.div
            {...rise(0.12)}
            className="relative order-first mx-auto w-[min(19.5rem,78vw)] px-3 sm:w-80 sm:px-0 lg:order-none lg:mx-0 lg:w-[26rem] lg:justify-self-end"
          >
            <div className="action-lines relative overflow-visible">
              <Portrait src={profile.photo} alt={profile.photoAlt} className="w-full" />

              {isComic ? (
                <span
                  className="sfx burst absolute -top-6 -left-8 grid size-24 place-items-center bg-pop text-center text-lg leading-none text-ink sm:-left-12 sm:size-28 sm:text-xl"
                  aria-hidden
                >
                  {comic.heroSfx}
                </span>
              ) : null}
            </div>

            {isComic ? (
              <p className="bubble mt-9 px-4 py-3 text-sm leading-snug font-bold">
                {comic.heroBubble}
              </p>
            ) : (
              <p className="mt-3 border-t border-border pt-3 text-xs leading-relaxed text-fg-subtle">
                {profile.location} · {profile.availability}
              </p>
            )}
          </motion.div>
        </div>

        {/* Facts: rule-separated in editorial, individual inked panels in comic. */}
        <motion.dl
          {...rise(0.34)}
          className="mt-12 grid gap-x-10 gap-y-5 border-t border-border pt-7 sm:mt-20 sm:grid-cols-3 sm:gap-y-6 sm:pt-8 comic:border-t-0 comic:pt-0"
        >
          {heroFacts.map((fact) => (
            <div
              key={fact.label}
              className="flex items-baseline gap-3 panel comic:items-center comic:gap-4 comic:p-4"
            >
              <dt className="display shrink-0 text-3xl text-accent comic:text-4xl">{fact.value}</dt>
              <dd className="text-sm leading-snug text-fg-muted comic:font-bold comic:text-ink">
                {fact.label}
              </dd>
            </div>
          ))}
        </motion.dl>

        <motion.div
          {...rise(0.42)}
          className="mt-10 flex items-center justify-between gap-4 pb-12 sm:mt-14 sm:pb-20"
        >
          <a
            href="#education"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-fg-subtle uppercase transition-colors hover:text-accent comic:font-comic comic:text-lg comic:tracking-normal"
          >
            <ArrowDown className="size-3.5" />
            {isComic ? 'Turn the page' : 'Keep reading'}
          </a>

          <div className="flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-fg-subtle transition-colors hover:text-accent"
            >
              <GithubIcon className="size-[1.15rem]" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-fg-subtle transition-colors hover:text-accent"
            >
              <LinkedinIcon className="size-[1.15rem]" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
