import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const siteUrl = "https://www.sohaiblaarichi.tech"
const siteTitle = "Sohaib Laarichi | Développeur Full Stack Java / Spring Boot / React"
const siteDescription =
  "Ingénieur d’État en Informatique diplômé de l’EMSI (2026), développeur Full Stack Java / Spring Boot et React. Disponible immédiatement à Casablanca et Marrakech pour un CDI."

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Sohaib Laarichi",
    "Développeur Full Stack",
    "Java",
    "Spring Boot",
    "React",
    "Next.js",
    "Docker",
    "Kubernetes",
    "Casablanca",
    "Marrakech",
    "EMSI Marrakech",
  ],
  applicationName: "CV en ligne — Sohaib Laarichi",
  authors: [{ name: "Sohaib LAARICHI", url: siteUrl }],
  creator: "Sohaib LAARICHI",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Sohaib Laarichi — Développeur Full Stack",
    type: "profile",
    firstName: "Sohaib",
    lastName: "LAARICHI",
    locale: "fr_FR",
    images: [
      {
        url: "/og-sohaib-laarichi.png",
        width: 1200,
        height: 630,
        alt: "Sohaib Laarichi — Développeur Full Stack Java / Spring Boot / React",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-sohaib-laarichi.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Sohaib LAARICHI",
    url: siteUrl,
    image: `${siteUrl}/moi-portrait.webp`,
    jobTitle: "Développeur Full Stack Java / Spring Boot / React",
    description: siteDescription,
    telephone: "+212701820101",
    email: "sohaiblaarichi112@gmail.com",
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "EMSI Marrakech (École Marocaine des Sciences de l'Ingénieur)",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Casablanca et Marrakech",
      addressCountry: "MA",
    },
    sameAs: [
      "https://www.linkedin.com/in/laarichi-sohaib",
      "https://github.com/Sohaib-Laarichi",
    ],
  }

  return (
    <html lang="fr" className={inter.variable}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
