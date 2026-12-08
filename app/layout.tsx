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
  title: "JGIX | Automation, Websites & AI Solutions",
  description: "JGIX builds practical digital solutions: Python automation, website development, bug fixing, API integration, database setup, AI chatbots, WordPress, and basic Web3 services.",
  metadataBase: new URL('https://jgix.global'),
  openGraph: {
    title: "JGIX | Automation, Websites & AI Solutions",
    description: "Practical digital solutions for real businesses—automation, websites, integrations, AI chatbots, WordPress, and basic Web3 services.",
    url: "https://jgix.global",
    siteName: "JGIX",
    images: [
      {
        url: "/230720207.png",
        width: 1200,
        height: 630,
        alt: "JGIX - Build. Automate. Scale.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JGIX | Automation, Websites & AI Solutions",
    description: "Python automation, websites, API integrations, AI chatbots, WordPress, and basic Web3 services.",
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