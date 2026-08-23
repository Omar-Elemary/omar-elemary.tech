type Props = {
  src: string
  alt: string
  className?: string
}

export function Portrait({ src, alt, className = '' }: Props) {
  return (
    <div className={`portrait-catch ${className}`.trim()}>
      <span className="portrait-orb" aria-hidden />
      <span className="portrait-orb-soft" aria-hidden />
      <img src={src} alt={alt} className="portrait-photo" width={2048} height={2048} />
    </div>
  )
}
