"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/brand/Logo";
import Button from "@/components/ui/Button";
import { navLinks } from "@/lib/brand";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  // Close the phone menu with the Escape key.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Phone menu: simple colour change.
  const linkClass = (href: string) =>
    `transition-colors hover:text-lime ${
      pathname === href ? "text-lime" : "text-mint/85"
    }`;

  // Top bar: the link pops up on a coral pill with a slight spring.
  const desktopLinkClass = (href: string) =>
    `block rounded-full px-2.5 py-2 transition duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:scale-110 hover:bg-coral hover:text-deep hover:shadow-lg hover:shadow-coral/40 focus-visible:-translate-y-0.5 focus-visible:scale-110 focus-visible:bg-coral focus-visible:text-deep active:scale-100 lg:px-3.5 ${
      pathname === href ? "bg-mint/10 text-lime" : "text-mint/85"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-mint/10 bg-deep/80 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4"
      >
        <Link href="/" onClick={close} aria-label="Nexomega home">
          <Logo className="h-14" />
        </Link>

        <ul className="hidden items-center gap-1 text-sm md:flex lg:gap-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={desktopLinkClass(link.href)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button href="/contact" size="md" onClick={close}>
            Enquire
          </Button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-11 items-center justify-center rounded-full border border-mint/30 md:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-5 stroke-mint" aria-hidden="true">
              <path
                d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-mint/10 bg-deep px-4 py-2 md:hidden"
        >
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-mint/10 last:border-0">
              <Link
                href={link.href}
                onClick={close}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`block py-4 text-lg ${linkClass(link.href)}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
