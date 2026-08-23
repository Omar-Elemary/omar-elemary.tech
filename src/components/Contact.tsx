import { ArrowUpRight } from 'lucide-react'
import { comic, contact, profile } from '../data/content'
import { useStyleMode } from '../lib/styleMode'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons'
import { Portrait } from './Portrait'
import { Reveal } from './Reveal'

const channels = [
  {
    label: 'WhatsApp',
    value: profile.phone,
    href: profile.whatsapp,
    external: true,
    Icon: WhatsappIcon,
  },
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  {
    label: 'LinkedIn',
    value: 'in/omar-elemaryy',
    href: profile.linkedin,
    external: true,
    Icon: LinkedinIcon,
  },
  {
    label: 'GitHub',
    value: 'Omar-Elemary',
    href: profile.github,
    external: true,
    Icon: GithubIcon,
  },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
]

export function Contact() {
  const { isComic } = useStyleMode()

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-12 border-t border-fg/15 pt-6 lg:grid-cols-[auto_1fr] lg:gap-12 comic:border-t-3 comic:border-ink">
            {isComic ? (
              <span
                className="sfx burst grid size-16 shrink-0 place-items-center bg-accent text-center text-base leading-none text-accent-fg lg:size-20 lg:text-lg"
                aria-hidden
              >
                {comic.sectionSfx.contact}
              </span>
            ) : (
              <span className="label pt-1 lg:w-12">08</span>
            )}

            <div>
              <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
                <div>
                  <h2
                    className="display max-w-2xl text-[1.85rem] text-balance sm:text-3xl lg:text-[2.75rem]"
                    dangerouslySetInnerHTML={{ __html: contact.headline }}
                  />
                  <p className="mt-5 max-w-xl leading-relaxed text-fg-muted comic:font-bold comic:text-fg">
                    {contact.body}
                  </p>

                  <div className="mt-8 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
                    <a
                      href={profile.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center justify-center gap-2 bg-fg px-5 py-3.5 text-sm font-semibold text-bg transition-colors hover:bg-accent hover:text-accent-fg sm:py-3 panel comic:bg-accent comic:font-comic comic:text-xl comic:text-accent-fg comic:hover:bg-pop comic:hover:text-ink"
                    >
                      {profile.phone}
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                    <a
                      href={profile.resume}
                      download
                      className="link self-center text-sm font-semibold text-fg-muted hover:text-fg sm:self-auto comic:font-comic comic:text-xl"
                    >
                      Download resume (PDF)
                    </a>
                  </div>
                </div>

                {/* Small second appearance of the portrait, signing off the page. */}
                <div className="mx-auto w-36 px-2 sm:w-40 sm:px-0 lg:mx-0 lg:w-36 lg:justify-self-end">
                  <Portrait src={profile.photo} alt={profile.photoAlt} className="w-full" />

                  {isComic ? (
                    <p className="bubble mt-8 px-3 py-2 text-xs leading-snug font-bold">
                      {comic.contactBubble}
                    </p>
                  ) : (
                    <p className="mt-3 border-t border-border pt-3 text-xs leading-relaxed text-fg-subtle">
                      {profile.name}
                      <br />
                      {profile.location}
                    </p>
                  )}
                </div>
              </div>

              <dl className="mt-14 grid gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4 comic:gap-4 comic:border-t-0 comic:pt-0">
                {channels.map(({ label, value, href, external, Icon }) => (
                  <div key={label} className="panel comic:p-4">
                    <dt className="label flex items-center gap-1.5">
                      {Icon ? <Icon className="size-3" /> : null}
                      {label}
                    </dt>
                    <dd className="mt-2 text-sm break-words">
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                        className="link text-fg-muted hover:text-accent"
                      >
                        {value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
