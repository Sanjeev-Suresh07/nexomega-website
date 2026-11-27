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
│       │   ├── layout/   # Navbar, Footer
│       │   ├── ui/       # Reusable buttons and page shells
│       │   └── 3d/       # React Three Fiber scenes
│       ├── data/     # Sample content (replaced by backend later)
│       └── lib/      # Shared helpers and brand constants
├── .gitignore
└── README.md
```

## Brand colours

| Role      | Colour            | Hex       |
| --------- | ----------------- | --------- |
| Primary   | Deep forest green | `#0b3b2a` |
| Primary   | Darker green      | `#06261b` |
| Secondary | Mint-white        | `#eaf7ee` |
| Accent    | Warm coral (CTA)  | `#ff6b4a` |
| Support   | Lime (logo)       | `#8dc63f` |

Defined once in `codes/src/app/globals.css` and mirrored in `codes/src/lib/brand.ts`.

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
