import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Instrument_Serif } from "next/font/google";
import { Syne } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { PROFILE } from "@/lib/profile";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  weight: ["400", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${PROFILE.name} — Software Developer`,
    template: `%s | Yodi.dev`,
  },
  description:
    "Portfolio of Yodi Hernando, an Information Systems student and software developer based in Batam, Indonesia.",
  metadataBase: new URL("https://victoreke.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Yodi.dev",
    title: `${PROFILE.name} — Software Developer`,
    description:
      "Portfolio of Yodi Hernando, an Information Systems student and software developer.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Software Developer`,
    description:
      "Portfolio of Yodi Hernando, an Information Systems student and software developer.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${instrument.variable} ${syne.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
