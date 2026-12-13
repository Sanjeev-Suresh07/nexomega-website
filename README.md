# Nexomega Website

Front end for Nexomega, a premium co-living, co-work and vacation-home brand in Dubai.

## Live demo

**https://sanjeev-suresh07.github.io/nexomega-website/**

This is a **front-end prototype for the company's review**, not the launched
website. Forms send nothing, photos and 3D views are concept illustrations,
unknown details show "To be confirmed", and the legal page is draft wording.
The Nexomega name, logo and images belong to the company.

## What has been built

| Page | What is on it |
| ---- | ------------- |
| Home | 3D room, services, shared spaces, compliance, landlord section |
| Co-live | Heading photo, 3D floor plan with five rooms, amenities, stay steps |
| Co-work | Heading photo, interactive 3D desk, etiquette, desk request form |
| Spaces | The five shared spaces with house tips |
| Landlords | Benefits, fit-out, property form |
| About, Team | Company, operator and the people |
| Contact | Call, email and map link, enquiry form |
| Legal | Draft privacy notice and terms |

Also included: the brand kit (logo, colours, fonts, icons), page wireframes, a
phone menu, scroll animation, a "page not found" screen and automatic
publishing to GitHub Pages.

## Progress

- [x] Brand kit and wireframes
- [x] All front-end pages and 3D scenes
- [x] Checks on desktop and phone-sized screens
- [ ] Testing on a real phone
- [ ] Company approval of wording, photos and legal text
- [ ] Back end: send and store forms, content management

## Folder layout

```
NexOmega/
├── Assests/          # Brand assets (local only, excluded by .gitignore)
├── codes/            # The Next.js project (everything is pushed from here)
│   ├── public/       # Static files served as-is (images, 3D models)
│   └── src/
│       ├── app/      # Pages and routes (App Router)
│       │   ├── layout.tsx, page.tsx, globals.css
│       │   └── about/, co-live/, co-work/, spaces/, landlords/, team/, contact/, legal/
│       ├── components/
│       │   ├── layout/    # Navbar, Footer
│       │   ├── ui/        # Reusable buttons and page shells
│       │   ├── sections/  # Page sections (hero, services, banners)
│       │   ├── brand/     # Logo and icons
│       │   ├── 3d/        # React Three Fiber scenes
│       │   ├── cowork/    # Desk explorer
│       │   ├── colive/    # Floor plan explorer
│       │   ├── explorer/  # Controls shared by both explorers
│       │   ├── forms/     # The shared preview form
│       │   └── wireframe/ # Layout review drawings
│       ├── data/     # Sample content (replaced by backend later)
│       └── lib/      # Shared helpers and brand constants
├── .github/          # Workflow that publishes the live demo
├── .gitignore
├── package.json      # Shortcuts so npm commands work here too
└── README.md
```

## Brand colours

| Name   | Role                        | Hex       |
| ------ | --------------------------- | --------- |
| deep   | Page background             | `#062d1b` |
| forest | Primary brand green         | `#004f39` |
| leaf   | Supporting green            | `#116b35` |
| teal   | Gradient highlight          | `#017359` |
| mint   | Secondary: text on dark     | `#ebf6f0` |
| lime   | Logo people, highlights     | `#8ec63f` |
| coral  | Accent: actions, menu hover | `#ff6b4a` |

Greens, mint and lime are sampled from the designer's palette swatches.
Defined in `codes/src/app/globals.css` and mirrored in `codes/src/lib/brand.ts`.

## Brand kit

Run the site and open `/brand` to see the logo, colours, contrast checks, type
scale, buttons and icons.

- Logo files: `codes/public/images/brand/`
- Logo and icons in code: `codes/src/components/brand/` (`artwork.ts` is
  generated from the brand PDFs)
- Fonts: Alexandria (headings, body, Arabic) and Barlow Condensed (labels).
  These are free stand-ins for the print fonts.

## Home page and 3D

- Home page sections: `codes/src/components/sections/`
- 3D room: `codes/src/components/3d/` (`Room.tsx` holds the furniture,
  `RoomScene.tsx` the lights and camera, `SceneShell.tsx` the loading and
  fallback rules shared by all 3D scenes)
- Page text: `codes/src/data/`

## Co-work page and 3D desk

- Page: `codes/src/app/co-work/page.tsx`
- Heading photo: `codes/public/images/cowork/shared-workspace.jpg` (concept image)
- Desk model and camera: `codes/src/components/3d/Desk.tsx`, `DeskScene.tsx`
- Highlight points, camera angles and text: `codes/src/data/cowork.ts`
- The desk request form is **front end only** and sends nothing yet.

3D motion is switched off for visitors whose device asks for reduced motion
(on Windows: Settings > Accessibility > Visual effects > Animation effects).

## Co-live page and 3D floor plan

- Page: `codes/src/app/co-live/page.tsx`
- Floor plan model: `codes/src/components/3d/FloorPlan.tsx` (a sample layout,
  not a real unit)
- Room views and text: `codes/src/data/colive.ts`
- Controls shared with the desk view: `codes/src/components/explorer/`

## Placeholders to fill in

Add a `value` to each entry once the company confirms it. Until then the page
shows "To be confirmed".

- `stayDetails` in `codes/src/data/colive.ts`
- `deskDetails` in `codes/src/data/cowork.ts`

## Other pages and forms

- Pages: `codes/src/app/` (spaces, landlords, about, team, contact, legal)
- All three forms use `codes/src/components/forms/PreviewForm.tsx`; their fields
  are in `codes/src/data/forms.ts`. **Nothing is sent** until the backend exists.
- The legal page is **draft wording** and needs the company's approval.

## Wireframes

Open `/wireframes` to review the layout of every page. The content is defined in
`codes/src/data/wireframes.ts`.

`/brand` and `/wireframes` are internal review pages. Remove them before launch.

## Getting started

Requires Node.js 20.9 or newer.

```powershell
cd codes
npm install
npm run dev
```

Open http://localhost:3000.

The root `package.json` forwards `npm run dev`, `build`, `start` and `lint`
to `codes/`, so these also work from the project folder.

## Scripts

| Command               | What it does                                  |
| --------------------- | --------------------------------------------- |
| `npm run dev`         | Local development server                      |
| `npm run build`       | Production build (run before deploy)          |
| `npm run build:pages` | Plain-file build for GitHub Pages (see below) |
| `npm run start`       | Serve the production build                    |
| `npm run lint`        | Check code style                              |

## Live demo (GitHub Pages)

The workflow in `.github/workflows/pages.yml` builds the site and publishes it
on every push to `main`. Address: `https://<github user>.github.io/<repository>/`.

One-time setup on GitHub: **Settings > Pages > Build and deployment > Source:
GitHub Actions**. Progress shows in the **Actions** tab.

How it differs from `npm run dev`:

- The workflow sets `STATIC_EXPORT=true` and `NEXT_PUBLIC_BASE_PATH=/<repository>`.
  `codes/next.config.ts` then writes plain files into `codes/out` and turns off
  features that need a server (image resizing, `cacheComponents`).
- Every `src` given to `next/image` must go through `withBase()` from
  `codes/src/lib/paths.ts`, or the image breaks on GitHub Pages.
- `codes/scripts/add-prefetch-aliases.mjs` copies the page-data files to the
  names the browser asks for. Without it every link shows 404 errors in the
  console.
- If the repository is renamed, the address changes with it. Nothing in the
  code needs editing.
- `/brand` and `/wireframes` are published too. Remove them before launch.

## Tech stack

Next.js, TypeScript, Tailwind CSS, React Three Fiber (Three.js), GSAP, Lenis.

## Package notes

Read this before updating packages. Run `npm audit` regularly.

- `three` and `@types/three` are held at **0.182**. Newer versions print a
  deprecation warning because React Three Fiber 9.8.2 still uses an old timer.
  Revisit when React Three Fiber is updated.
- `eslint` stays on **9**. npm marks it as no longer supported, but some plugins
  used by `eslint-config-next` do not support version 10 yet.
- `typescript` stays on **5**. Newer major versions are not tested here.
- `react` must stay below 19.4 (required by React Three Fiber 9.8.2).
- `gsap` and `lenis` are installed but not used. Scroll animation is plain CSS
  (`globals.css`). Remove them if no richer animation is wanted.
