import type { Metadata } from "next";
import { Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kavipriya.in"),
  title: "Kavipriya — Full Stack Developer | MERN, FastAPI & AI",
  description:
    "Portfolio of Kavipriya — Full Stack Developer specializing in React.js, Next.js, TypeScript, Node.js, Python (FastAPI), MongoDB, PostgreSQL, and AI-integrated web applications.",
  keywords: [
    "Kavipriya",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "Node.js",
    "AI Integration",
    "Portfolio",
  ],
  authors: [{ name: "Kavipriya", url: "https://kavipriya.in" }],
  creator: "Kavipriya",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://kavipriya.in",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://kavipriya.in",
    siteName: "Kavipriya",
    title: "Kavipriya — Full Stack Developer | MERN, FastAPI & AI",
    description:
      "Portfolio of Kavipriya — Full Stack Developer building modern, scalable web applications with MERN, TypeScript, FastAPI, and AI.",
    images: [
      {
        url: "/images/profile.jpg",
        width: 1024,
        height: 1024,
        alt: "Kavipriya — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kavipriya — Full Stack Developer | MERN, FastAPI & AI",
    description:
      "Portfolio of Kavipriya — Full Stack Developer building modern, scalable web applications with MERN, TypeScript, FastAPI, and AI.",
    images: ["/images/profile.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
