// On GitHub Pages the site is served from /<repository name>/, so files in
// `public` need that prefix. Next.js adds it to links but not to image paths.
// Use this for every `src` given to next/image. It does nothing in development.
export function withBase(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
