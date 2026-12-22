import type { Metadata, Viewport } from "next";
import { DM_Mono, DM_Sans, Manrope } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ashpaq-pathan-portfolio.vercel.app"),
  title: "Ashpaq Khan Pathan | Full-Stack, Cloud & AI Developer",
  description:
    "Portfolio of Ashpaq Khan Pathan, a BCA student focused on full-stack development, cloud infrastructure, cybersecurity and AI.",
  applicationName: "Ashpaq Khan Pathan Portfolio",
  openGraph: {
    title: "Ashpaq Khan Pathan — Engineering beyond the clouds",
    description: "Full-Stack Development · Cloud Infrastructure · AI",
    url: "/",
    siteName: "Ashpaq Khan Pathan Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Ashpaq Khan Pathan | Developer Portfolio",
    description:
      "BCA student exploring full-stack development, cloud infrastructure, cybersecurity and AI.",
  },
  robots: {
    index: true,
    follow: true,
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
      <body className={`${dmSans.variable} ${manrope.variable} ${dmMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
