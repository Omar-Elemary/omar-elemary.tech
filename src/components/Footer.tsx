import { ArrowUp } from 'lucide-react'
import { comic, profile } from '../data/content'
import { useStyleMode } from '../lib/styleMode'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export function Footer() {
  const { isComic } = useStyleMode()

  return (
    <footer className="border-t border-border py-8 pb-[max(2rem,env(safe-area-inset-bottom))] comic:border-t-3 comic:border-ink">
      {isComic ? (
        <p className="sfx mb-6 text-center text-3xl text-accent sm:text-4xl">
          {comic.toBeContinued}
        </p>
      ) : null}

      <div className="mx-auto flex max-w-6xl flex-col-reverse items-start justify-between gap-5 px-4 sm:flex-row sm:items-center sm:px-6">
        <p className="text-xs leading-relaxed text-fg-subtle comic:font-bold">
          © {new Date().getFullYear()} {profile.name}. Built by hand in React and Tailwind.
        </p>

        <div className="flex items-center gap-5">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-fg-subtle transition-colors hover:text-accent"
          >
            <GithubIcon className="size-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-fg-subtle transition-colors hover:text-accent"
          >
            <LinkedinIcon className="size-4" />
          </a>
          <a
            href="#top"
            className="link text-xs font-semibold text-fg-subtle hover:text-accent"
          >
            Back to top
            <ArrowUp className="ml-1 inline size-3" />
          </a>
        </div>
      </div>
    </footer>
  )
}
