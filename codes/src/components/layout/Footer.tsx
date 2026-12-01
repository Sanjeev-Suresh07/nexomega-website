import Link from "next/link";
import Logo from "@/components/brand/Logo";
import { brand, navLinks } from "@/lib/brand";

export default function Footer() {
  return (
    <footer className="bg-brand-gradient border-t border-mint/10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 text-sm text-mint/80 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="h-20" />
          <p className="mt-4 font-condensed text-eyebrow font-semibold uppercase tracking-[0.2em] text-lime">
            {brand.tagline}
          </p>
        </div>

        <ul className="space-y-2">
          {[...navLinks, { label: "Legal", href: "/legal" }].map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-lime">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <address className="space-y-2 not-italic">
          <p>{brand.address}</p>
          <p>
            <a href={`tel:${brand.phone.replace(/-/g, "")}`} className="hover:text-lime">
              {brand.phone}
            </a>
          </p>
          <p>
            <a href={`mailto:${brand.email}`} className="break-all hover:text-lime">
              {brand.email}
            </a>
          </p>
        </address>
      </div>

      <p className="border-t border-mint/10 px-4 py-5 text-center text-xs text-mint/70">
        &copy; {brand.copyrightYear} {brand.operator}
      </p>
    </footer>
  );
}
