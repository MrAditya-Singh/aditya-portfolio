# Aditya Singh — Portfolio

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3.

Cinematic particle intro → editorial hero with a cursor-tracking portrait → About, Skills, Projects (with detail modal), Achievements, Contact.

## Requirements

- Node.js 18.18 or newer (tested on Node 22)
- npm 9 or newer

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Edit your content

Everything is in `src/data/site.ts`:

- `linkedin` and `email` are empty by default. When set, the LinkedIn button and the email contact form appear. When empty, they are hidden and the contact section shows a GitHub card.
- Add `github` / `demo` URLs to any project in `projects` to show GitHub / Live Demo buttons in its modal.
- Skills, achievements and roles are defined in the same file.

## Project structure

```
src/app          layout, page, global styles
src/components   Intro, Navbar, Hero, Avatar, About, Skills, Projects, Achievements, Contact, Footer
src/data         site.ts (all content)
src/hooks        useTypewriter
public/avatar    center.png (transparent portrait), particles.jpg (intro particle source)
```

## Notes

- Fonts (Plus Jakarta Sans, JetBrains Mono) load from Google Fonts at runtime; the build does not need network access for fonts.
- The intro can be skipped (button, Enter or Escape) and is disabled for users who prefer reduced motion.
