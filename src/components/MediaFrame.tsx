type Kind = 'portrait' | 'document' | 'scene' | 'screenshot'

type Props = {
  src: string
  alt?: string
  kind: Kind
  className?: string
}

const kindClass: Record<Kind, string> = {
  /* Keep the headshot at a real size so a 288px source does not smear. */
  portrait: 'aspect-square w-full object-cover object-[center_18%]',
  /* Certificates stay whole — contain, never crop names or seals. */
  document: 'mx-auto max-h-56 w-auto max-w-full object-contain',
  /* Group / event stills. Bias toward faces, not floors. */
  scene: 'aspect-[3/2] w-full object-cover object-[center_28%]',
  screenshot: 'aspect-video w-full object-contain',
}

const shellClass: Record<Kind, string> = {
  portrait: 'overflow-hidden bg-bg-alt',
  document: 'grid min-h-44 place-items-center bg-bg-alt px-4 py-5',
  scene: 'overflow-hidden bg-bg-alt',
  screenshot: 'overflow-hidden bg-bg-alt',
}

export function MediaFrame({ src, alt = '', kind, className = '' }: Props) {
  return (
    <div className={`${shellClass[kind]} ${className}`.trim()}>
      <img src={src} alt={alt} className={kindClass[kind]} />
    </div>
  )
}
