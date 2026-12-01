import type { Metadata } from "next";
import { Alexandria, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Geometric Latin + Arabic family: headings and body text.
// `subsets` lists what to preload; Arabic still loads when a page uses it.
const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["latin"],
});

// Condensed family, as on the signage: eyebrows and short labels.
const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: "600",
});

export const metadata: Metadata = {
  title: {
    default: "Nexomega | Co-live & Co-work in Dubai",
    template: "%s | Nexomega",
  },
  description:
    "Nexomega: premium co-living, co-working and vacation-home management in Dubai.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${alexandria.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
