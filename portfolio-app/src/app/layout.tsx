import type { Metadata } from "next";
import { Cormorant_Garamond, Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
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
  title: "Kavipriya — Full Stack Developer",
  description: "Portfolio of Kavipriya — Full Stack Developer building modern, scalable, and user-focused web applications.",
  keywords: ["Full Stack Developer", "React", "Next.js", "Node.js", "FastAPI", "Portfolio", "Kavipriya"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://kavipriya.in",
    siteName: "Kavipriya",
    title: "Kavipriya — Full Stack Developer",
    description: "Portfolio of Kavipriya — Full Stack Developer building modern, scalable, and user-focused web applications.",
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
    title: "Kavipriya — Full Stack Developer",
    description: "Portfolio of Kavipriya — Full Stack Developer building modern, scalable, and user-focused web applications.",
    images: ["/images/profile.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
