# Nexomega Website

Front end for Nexomega, a premium co-living, co-work and vacation-home brand in Dubai.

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
│       │   ├── cowork/    # Desk explorer and request form
│       │   └── wireframe/ # Layout review drawings
│       ├── data/     # Sample content (replaced by backend later)
│       └── lib/      # Shared helpers and brand constants
├── .gitignore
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
- Desk model and camera: `codes/src/components/3d/Desk.tsx`, `DeskScene.tsx`
- Highlight points, camera angles and text: `codes/src/data/cowork.ts`
- The desk request form is **front end only** and sends nothing yet.

3D motion is switched off for visitors whose device asks for reduced motion
(on Windows: Settings > Accessibility > Visual effects > Animation effects).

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

## Scripts

| Command         | What it does                       |
| --------------- | ---------------------------------- |
| `npm run dev`   | Local development server           |
| `npm run build` | Production build (run before deploy) |
| `npm run start` | Serve the production build         |
| `npm run lint`  | Check code style                   |

## Tech stack

Next.js, TypeScript, Tailwind CSS, React Three Fiber (Three.js), GSAP, Lenis.
