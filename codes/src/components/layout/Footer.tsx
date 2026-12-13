import Link from "next/link";
import Logo from "@/components/brand/Logo";
import { brand, navLinks } from "@/lib/brand";

// Team and Legal are not in the top menu, so the footer is where to find them.
const footerLinks = [
  ...navLinks,
  { label: "Team", href: "/team" },
  { label: "Legal", href: "/legal" },
];

// Compact: logo and links on one row, contact details and copyright below.
export default function Footer() {
  return (
    <footer className="bg-brand-gradient border-t border-mint/10 text-mint/80">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center gap-4 py-5 md:flex-row md:justify-between">
          <Link href="/" aria-label="Nexomega home">
            <Logo className="h-12" />
          </Link>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-coral">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-center gap-2 border-t border-mint/10 py-4 text-center text-xs lg:flex-row lg:justify-between">
          <address className="flex flex-wrap justify-center gap-x-4 gap-y-1 not-italic">
            <span>{brand.address}</span>
            <a href={`tel:${brand.phone.replace(/-/g, "")}`} className="hover:text-coral">
              {brand.phone}
            </a>
            <a href={`mailto:${brand.email}`} className="break-all hover:text-coral">
              {brand.email}
            </a>
          </address>
          <p>
            &copy; {brand.copyrightYear} {brand.operator}
          </p>
        </div>
      </div>
    </footer>
  );
}
