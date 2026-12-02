# Terrova Build

Landing page for an architecture, engineering and construction firm, built with Next.js, TypeScript and Tailwind CSS.

## Getting started

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | development server |
| `npm run build` | production build |
| `npm run start` | serves the production build |
| `npm run lint` | ESLint |

## Where things are

| Path | What is there |
| --- | --- |
| `data/templates.json` | all text, links, images, icons and contact details |
| `types/templates.types.ts` | the types of that data |
| `app/globals.css` | the theme colours |
| `app/layout.tsx` | fonts, metadata, header and footer |
| `app/page.tsx` | the sections and their order |
| `components/common` | header and footer |
| `components/sections` | the sections of the page |
| `components/ui` | shared parts: icons, logo, buttons, headings, helpers |
| `public/images` | photos and the logo |

## Good to know

- **Text and contact details** are changed only in `data/templates.json`. The contact details are written once (`common.company.contactItems`); the contact section shows them all, `common.Footer.contactIds` picks which of them the footer shows.
- **Icons** are stored by name. A new icon is first added to `components/ui/Icon.tsx`.
- **Section ids** in the data match the menu and footer links (`"#about"` → `"id": "about"`).
- **Project filters** are made from the projects' `category` values, so a new category gets its own filter on its own.
- **Colours** are variables in `app/globals.css`. The see-through ones (shadows, shades, photo fades) do not follow the main colours on their own, so change them too when the theme changes.
- **Screen sizes**: phones and tablets have their own layout; from 1024px up the page is laid out on a 1920px canvas and scaled, so 1024px, 1440px and 1920px screens look the same.

## Before going live

- The quote form does not send anything yet (`components/ui/useDummySubmit.ts`), although it shows a thank-you message.
- The address, phone number, e-mail and social links are placeholders.
- The figures (projects, years, on-time rate, rating), projects and reviews need real content.
