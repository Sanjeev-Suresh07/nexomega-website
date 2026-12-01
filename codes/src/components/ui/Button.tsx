import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  size?: "md" | "lg";
  className?: string;
  onClick?: () => void;
};

// primary = coral call to action (book, rent, enquire). Use sparingly.
// outline = secondary action.
const variants = {
  primary: "bg-coral text-deep hover:brightness-110",
  outline: "border border-mint/40 text-mint hover:border-lime hover:text-lime",
};

const sizes = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-8 text-base",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "lg",
  className = "",
  onClick,
}: ButtonProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap transition ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  );
}
