import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stephen Jonathan Onggowarsito — Creative Technologist",
  description:
    "Portfolio of Stephen Jonathan Onggowarsito — Creative Technologist, photographer, designer and filmmaker from Surabaya. ISB undergraduate & student mentor at Universitas Ciputra Surabaya.",
  keywords: [
    "Stephen Jonathan Onggowarsito",
    "Creative Technologist",
    "portfolio",
    "photography",
    "graphic design",
    "film",
    "Surabaya",
  ],
  openGraph: {
    title: "Stephen Jonathan Onggowarsito — Creative Technologist",
    description:
      "Photography, design identities, motion films and a verified record — one visual system from Surabaya.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#060a12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
