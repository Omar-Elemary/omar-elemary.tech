# Omar Elemary — Portfolio

Personal portfolio site for Omar Elemary, Agentic AI Engineer and Applied Data Scientist.

Single-page site built with Vite, React, TypeScript, and Tailwind CSS v4.

The public site is the editorial look (warm ink/cream, Instrument Serif). Comic mode stays in the
codebase but the switcher is hidden. Theme is light or dark, defaulting to dark.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and emit dist/
npm run preview  # serve the production build
npm run lint
```

Node 20 or newer is required.

## Editing content

All copy lives in a single file: [`src/data/content.ts`](src/data/content.ts). Components read from
it and never hardcode text, so updating the site means editing that one file.

| What to change | Export to edit |
| --- | --- |
| Name, headline, pitch, photo, contact links | `profile` |
| Nav items | `navSections` |
| Hero fact row | `heroFacts` |
| Agentic pipeline steps | `pipeline` |
| Focus areas and opinionated pull quotes | `focusAreas`, `principles` |
| Work history | `experience` |
| Projects and filter tags | `projects`, `projectTags` |
| Toolkit rows | `skillGroups` |
| Degree | `education` |
| Achievements, certificates, courses, training | `credentials` |
| Leadership | `leadership` |
| Closing section copy | `contact` |
| Comic-only copy: balloons, sound effects, captions | `comic` |

The `comic` export is additive — speech balloon lines, the sound effect stamped on each section
header (`sectionSfx`, keyed by section id), narration captions, and the issue title. None of it
renders in the editorial style.

`profile.headline` and `contact.headline` are rendered as HTML so a phrase can be wrapped in `<em>`
to pick up the italic serif and accent colour:

```ts
headline: 'I build AI that plans, acts, and <em>shows its receipts.</em>',
```

Icons are referenced by name (for example `"Workflow"`). Add new names to the registry in
[`src/lib/icons.ts`](src/lib/icons.ts); anything unmapped falls back to a generic layers icon.

## How the two styles share one component tree

Colors are CSS custom properties in [`src/index.css`](src/index.css), with one block per
combination: `:root` (editorial light), `.dark`, `.style-comic`, and `.style-comic.dark`. Components
use semantic utilities (`bg-surface`, `text-fg-muted`, `text-accent`), so a palette change is a
one-block edit.

There is a single set of components rather than one per style. Comic-specific styling arrives two
ways:

1. **A Tailwind custom variant.** `@custom-variant comic` means any utility can be prefixed, e.g.
   `class="border-b border-border comic:border-b-3"`. This works for utilities only.
2. **Comic primitive classes**, all scoped under `.style-comic` in CSS so they are inert in the
   editorial style and can be applied unconditionally: `.panel` (inked border plus hard offset
   shadow), `.bubble` (speech balloon with a CSS tail), `.halftone` (Ben-Day dot screen), `.burst`
   (twenty-point starburst via `clip-path`), `.sfx` (sound-effect lettering), `.action-lines`, and
   `.photo` (grayscale, high contrast, duotone wash, dot screen — what makes the portrait look
   printed rather than photographed).

Note that the `comic:` variant does **not** work on those primitives, since Tailwind variants only
apply to utilities. Write `class="panel"`, not `class="comic:panel"`.

Genuinely extra markup — balloons, starbursts, narration boxes — is rendered conditionally via the
`useStyleMode()` hook in [`src/lib/styleMode.ts`](src/lib/styleMode.ts).

Shared display type, labels, and the hover underline are the `.display`, `.label`, and `.link`
classes, each with a comic override in the same file.

## Replacing the photo and resume

The portrait at `public/img/omar.jpg` appears in the hero and again above the contact details.

To add a credential later: drop the scan or PDF in `public/credentials/` (or an event still in
`public/photos/`) and add one object to `credentials` in `content.ts` with `kind`, `title`, `issuer`,
`period`, and optional `image` / `file` / `photo`.

Same for the resume: drop the new PDF at `public/Omar-Elemary-Resume.pdf`, keeping the filename, and
every download link picks it up.

## Deploying to GitHub Pages

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and publishes `dist/` on every
push to `main`. One-time setup:

1. Create a GitHub repository named `Omar-Elemary.github.io` (empty, no README).
2. Push this folder to it:

   ```bash
   git init
   git add .
   git commit -m "Add portfolio site"
   git branch -M main
   git remote add origin https://github.com/Omar-Elemary/Omar-Elemary.github.io.git
   git push -u origin main
   ```

3. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.

The site then goes live at `https://omar-elemary.github.io`.

### Using a project repo instead

If you deploy to a repo with a different name (for example `portfolio`), the site is served from a
subpath, so set the matching base in [`vite.config.ts`](vite.config.ts):

```ts
base: '/portfolio/',
```

## Project structure

```
public/
  favicon.svg
  img/omar.jpg              portrait used in the hero and contact section
  Omar-Elemary-Resume.pdf
src/
  data/content.ts           all site copy
  hooks/
    useTheme.ts             theme state, localStorage, prefers-color-scheme
    useActiveSection.ts     IntersectionObserver scroll-spy for the nav
  lib/
    icons.ts                icon name -> component registry
    styleMode.ts            style context and useStyleMode hook
  components/
    StyleModeProvider       provides style mode, toggles the html class
    Nav, Footer             chrome
    Section, Reveal         numbered section header and scroll-reveal wrapper
    ThemeToggle, StyleToggle    the two nav switches
    BrandIcons              GitHub/LinkedIn marks, inlined because
                            lucide-react dropped brand icons
    Hero, Approach, Experience, Projects,
    Skills, Certifications, Beyond, Contact
  index.css                 four palettes, fonts, comic primitives
  App.tsx                   section order
```

`index.html` carries a small pre-paint script that applies the saved theme and style classes before
first render, so neither switch flashes the wrong look on reload.
