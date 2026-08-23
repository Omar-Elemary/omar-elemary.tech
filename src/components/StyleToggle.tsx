import { useStyleMode } from '../lib/styleMode'

/**
 * Switches between the editorial and comic presentations. Rendered as a pair of
 * labels rather than an icon so the two options are self-explanatory.
 */
export function StyleToggle() {
  const { styleMode, setStyleMode } = useStyleMode()

  const options = [
    { id: 'editorial', label: 'Editorial' },
    { id: 'comic', label: 'Comic' },
  ] as const

  return (
    <div
      role="group"
      aria-label="Visual style"
      className="flex items-center border border-border comic:border-3 comic:shadow-ink-sm"
    >
      {options.map((option) => {
        const isActive = styleMode === option.id
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => setStyleMode(option.id)}
            aria-pressed={isActive}
            className={`px-2.5 py-1 text-[0.7rem] font-semibold tracking-wider uppercase transition-colors comic:font-comic comic:text-sm comic:tracking-normal ${
              isActive
                ? 'bg-fg text-bg comic:bg-accent comic:text-accent-fg'
                : 'text-fg-subtle hover:text-fg'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
