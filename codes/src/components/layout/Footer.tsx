import { brand } from "@/lib/brand";

export default function Footer() {
  return (
    <footer className="border-t border-mint/10 bg-forest">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 text-sm text-mint/70 md:flex-row md:justify-between">
        <p>
          &copy; {brand.copyrightYear} {brand.operator}
        </p>
        <p>
          {brand.address} &middot; {brand.phone} &middot; {brand.email}
        </p>
      </div>
    </footer>
  );
}
