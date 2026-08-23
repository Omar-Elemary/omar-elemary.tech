import { useState } from 'react'
import type { PhotoSlide } from '../data/content'

type Props = {
  slides: PhotoSlide[]
  href?: string
  /** Used only for accessibility, not shown on screen. */
  label: string
}

function shuffle<T>(items: T[]): T[] {
  const next = [...items]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

export function PhotoStrip({ slides, href, label }: Props) {
  const [ordered] = useState(() => shuffle(slides))
  const loop = [...ordered, ...ordered]
  const duration = Math.max(42, ordered.length * 5)

  const track = (
    <div className="marquee-track gap-4 pr-4" style={{ animationDuration: `${duration}s` }}>
      {loop.map((slide, index) => (
        <figure
          key={`${slide.src}-${index}`}
          className="w-[13.5rem] shrink-0 sm:w-[20rem] lg:w-[26rem]"
        >
          <div className="aspect-[3/2] overflow-hidden bg-bg-alt">
            <img
              src={slide.src}
              alt=""
              draggable={false}
              className={
                slide.fit === 'contain'
                  ? 'h-full w-full object-contain p-3'
                  : 'h-full w-full object-cover object-[center_28%]'
              }
            />
          </div>
        </figure>
      ))}
    </div>
  )

  return (
    <div className="w-full">
      {href ? (
        <a
          href={href}
          className="marquee block cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={label}
        >
          {track}
        </a>
      ) : (
        <div className="marquee" aria-label={label}>
          {track}
        </div>
      )}
    </div>
  )
}
