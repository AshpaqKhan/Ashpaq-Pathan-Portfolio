import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ashpaq Khan Pathan | Full-Stack, Cloud & AI Developer",
  description: "Portfolio of Ashpaq Khan Pathan — BCA student focused on full-stack development, cloud technology, infrastructure and AI.",
  metadataBase: new URL("https://github.com/AshpaqKhan"),
  openGraph: {
    title: "Ashpaq Khan Pathan — Engineering beyond the clouds",
    description: "Full-Stack • Cloud • AI",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e9f5ff"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}