import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navSections, profile } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'
import type { Theme } from '../hooks/useTheme'

const sectionIds = navSections.map((section) => section.id)

type Props = {
  theme: Theme
  onToggleTheme: () => void
}

export function Nav({ theme, onToggleTheme }: Props) {
  const activeId = useActiveSection(sectionIds)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-border bg-bg/90 backdrop-blur-md comic:border-b-3 comic:bg-bg'
          : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:gap-6 sm:px-6">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <Logo className="size-8 shrink-0 sm:size-9" />
          <span className="display truncate text-[1.25rem] whitespace-nowrap sm:text-[1.65rem] comic:text-3xl">
            <span className="sm:hidden">Omar</span>
            <span className="hidden sm:inline">Omar Elemary</span>
          </span>
        </a>

        <ul className="hidden items-center gap-4 xl:gap-6 lg:flex">
          {navSections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={`text-sm transition-colors comic:font-comic comic:text-lg ${
                  activeId === section.id ? 'text-accent' : 'text-fg-subtle hover:text-fg'
                }`}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 sm:gap-4">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href={profile.resume}
            download
            className="link hidden text-sm font-semibold sm:block comic:font-comic comic:text-lg"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="grid size-10 place-items-center text-fg-muted transition-colors hover:text-accent lg:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto overflow-x-hidden border-t border-border bg-bg lg:hidden"
          >
            <ul className="mx-auto max-w-6xl px-4 py-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
              {navSections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-12 items-baseline gap-4 border-b border-border py-3.5 text-sm ${
                      activeId === section.id ? 'text-accent' : 'text-fg-muted'
                    }`}
                  >
                    <span className="text-xs text-fg-subtle tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {section.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={profile.resume}
                  download
                  onClick={() => setMenuOpen(false)}
                  className="mt-4 mb-2 block bg-fg px-4 py-3 text-center text-sm font-semibold text-bg"
                >
                  Download resume
                </a>
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
