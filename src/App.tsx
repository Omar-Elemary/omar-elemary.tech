import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Education } from './components/Education'
import { Approach } from './components/Approach'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Certificates } from './components/Certificates'
import { Extracurricular } from './components/Extracurricular'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { useTheme } from './hooks/useTheme'
import { StyleModeProvider } from './components/StyleModeProvider'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <StyleModeProvider>
      <div id="top" className="min-h-dvh overflow-x-hidden bg-bg text-fg">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-fg"
        >
          Skip to content
        </a>

        <Nav theme={theme} onToggleTheme={toggleTheme} />

        <main id="main">
          <Hero />
          <Education />
          <Approach />
          <Experience />
          <Projects />
          <Skills />
          <Certificates />
          <Extracurricular />
          <Contact />
        </main>

        <Footer />
      </div>
    </StyleModeProvider>
  )
}
