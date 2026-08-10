import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { PROFILE } from "@/lib/profile";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${PROFILE.name}`,
    template: `%s | ${PROFILE.brand}`,
  },
  description:
    `Portfolio of ${PROFILE.name}, an Information Systems student and software developer based in ${PROFILE.location}.`,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: PROFILE.brand,
    title: `${PROFILE.name}`,
    description:
      `Portfolio of ${PROFILE.name}, an Information Systems student and software developer.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name}`,
    description:
      `Portfolio of ${PROFILE.name}, an Information Systems student and software developer.`,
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
      className={`dark ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
