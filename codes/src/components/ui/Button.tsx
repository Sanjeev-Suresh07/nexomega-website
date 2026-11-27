import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
};

// Primary = coral call-to-action (book, rent, enquire).
// Outline = secondary action.
export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-coral text-deep hover:brightness-110"
      : "border border-mint/40 text-mint hover:border-lime hover:text-lime";

  return (
    <Link
      href={href}
      className={`inline-flex h-12 items-center justify-center rounded-full px-7 text-sm font-semibold transition ${styles}`}
    >
      {children}
    </Link>
  );
}
