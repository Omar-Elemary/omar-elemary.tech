import type { ReactNode } from 'react'
import { comic } from '../data/content'
import { useStyleMode } from '../lib/styleMode'
import { Reveal } from './Reveal'

type Props = {
  id: string
  /** Two-digit editorial index, e.g. "01". */
  index: string
  /** Serif-italic (editorial) or accent (comic) emphasis via <em>. */
  title: string
  standfirst?: string
  children?: ReactNode
  /** Extra content in the title column, kept aligned with the heading. */
  headerExtra?: ReactNode
  /** Full-bleed photo strip that belongs to this section, rendered after the body. */
  band?: ReactNode
  alt?: boolean
}

export function Section({
  id,
  index,
  title,
  standfirst,
  children,
  headerExtra,
  band,
  alt = false,
}: Props) {
  const { isComic } = useStyleMode()
  const sfx = comic.sectionSfx[id]
  const caption = comic.sectionCaption[id]

  return (
    <section id={id} className={alt ? 'bg-bg-alt py-14 sm:py-20 lg:py-28' : 'py-14 sm:py-20 lg:py-28'}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-6 border-t border-fg/15 pt-6 lg:grid-cols-[auto_1fr] lg:gap-12 comic:border-t-3 comic:border-ink">
            {isComic ? (
              <span
                className="sfx burst grid size-16 shrink-0 place-items-center bg-accent text-center text-base leading-none text-accent-fg lg:size-20 lg:text-lg"
                aria-hidden
              >
                {sfx ?? index}
              </span>
            ) : (
              <span className="label pt-1 lg:w-12">{index}</span>
            )}

            <div>
              {isComic && caption ? (
                <p className="panel mb-4 inline-block bg-accent-soft px-3 py-1.5 text-xs font-bold text-ink uppercase">
                  {caption}
                </p>
              ) : null}

              <h2
                className="display max-w-2xl text-[1.85rem] text-balance sm:text-3xl lg:text-[2.75rem] comic:sm:text-[3.5rem]"
                dangerouslySetInnerHTML={{ __html: title }}
              />

              {standfirst ? (
                <p className="mt-5 max-w-2xl leading-relaxed text-fg-muted comic:font-bold comic:text-fg">
                  {standfirst}
                </p>
              ) : null}

              {headerExtra}
            </div>
          </div>
        </Reveal>

        {children ? <div className="mt-10 sm:mt-14">{children}</div> : null}
      </div>

      {band ? <div className="mt-12 overflow-hidden sm:mt-24">{band}</div> : null}
    </section>
  )
}
