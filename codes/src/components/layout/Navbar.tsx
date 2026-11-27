import Link from "next/link";
import { brand, navLinks } from "@/lib/brand";

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-mint/10 bg-deep/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-semibold tracking-wide">
          {brand.name}
        </Link>
        <ul className="hidden gap-6 text-sm md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-mint/80 transition-colors hover:text-lime"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
