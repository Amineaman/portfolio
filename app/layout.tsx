import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "Amine - Portfolio | Full Stack Developer",
    template: "%s | Amine Portfolio"
  },
  description: "Professional portfolio of Amine, a skilled Full Stack Developer specializing in modern web technologies. Explore my projects, skills, and experience in web development.",
  keywords: ["Amine", "Portfolio", "Full Stack Developer", "Web Developer", "React", "Next.js", "TypeScript", "Software Engineer"],
  authors: [{ name: "Amine" }],
  creator: "Amine",
  publisher: "Amine",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://amine-portfolio.vercel.app'),
  openGraph: {
    title: "Amine - Portfolio | Full Stack Developer",
    description: "Professional portfolio showcasing my work as a Full Stack Developer. Discover my projects, technical skills, and professional experience.",
    type: "website",
    locale: "en_US",
    siteName: "Amine Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amine - Portfolio | Full Stack Developer",
    description: "Professional portfolio showcasing my work as a Full Stack Developer. Discover my projects, technical skills, and professional experience.",
    creator: "@amine",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
