// Small condensed label that sits above a heading.
export default function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-condensed text-eyebrow font-semibold uppercase tracking-[0.2em] text-lime">
      {children}
    </p>
  );
}
