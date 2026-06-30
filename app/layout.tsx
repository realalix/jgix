import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-display",
  weight: ['400', '500', '600', '700', '800']
});

export const metadata: Metadata = {
  title: "JGIX | Jagadeesh Global Industries - Premium Parent Company",
  description: "The premier parent company powering a diverse portfolio of innovative software companies. We drive global digital transformation through strategic investments, exceptional talent, and visionary leadership.",
  metadataBase: new URL('https://jgix.global'),
  openGraph: {
    title: "JGIX | Jagadeesh Global Industries",
    description: "Driving global digital transformation through strategic investments, exceptional talent, and visionary leadership.",
    url: "https://jgix.global",
    siteName: "JGIX",
    images: [
      {
        url: "/230720207.png", // Use your existing image or create a dedicated OG image
        width: 1200,
        height: 630,
        alt: "JGIX - Connected Ventures. Exponential Impact.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JGIX | Jagadeesh Global Industries",
    description: "The premier parent company powering innovative software companies worldwide.",
    images: ["/230720207.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} bg-slate-950 text-white overflow-x-hidden font-inter`}>
        <div className="relative min-h-screen page-shell">
          <div className="absolute inset-0 pointer-events-none luxury-glow-gradient" />
          <div className="absolute inset-0 pointer-events-none bg-grid opacity-20" />
          <div className="relative z-10">{children}</div>
        </div>
      </body>
    </html>
  );
}