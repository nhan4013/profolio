import type { Metadata, Viewport } from "next";
import { VT323, Press_Start_2P } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
  display: "swap",
});

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} // ${profile.role}`,
  description: profile.tagline,
  keywords: [
    profile.name,
    "portfolio",
    "software engineer",
    "full-stack developer",
    "Python",
    "Java",
    "React",
    "AWS",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} // ${profile.role}`,
    description: profile.tagline,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0e0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${vt323.variable} ${pressStart.variable}`}>
      <body>{children}</body>
    </html>
  );
}
