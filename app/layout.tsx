import type { Metadata, Viewport } from "next";
// @ts-ignore Next.js handles global CSS imports at build time.
import "./globals.css";

export const metadata: Metadata = {
  title: "Ashpaq Khan Pathan | Full-Stack, Cloud & AI Developer",
  description:
    "Portfolio of Ashpaq Khan Pathan — BCA student focused on full-stack development, cloud technology, infrastructure and AI.",
  openGraph: {
    title: "Ashpaq Khan Pathan — Engineering beyond the clouds",
    description: "Full-Stack • Cloud • AI",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08131f",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
