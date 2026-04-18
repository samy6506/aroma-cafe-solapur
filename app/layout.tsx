import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: '--font-serif'
});

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-sans'
});

export const metadata: Metadata = {
  title: "Aroma Cafe | Solapur's Premium Rooftop Dining",
  description: 'Experience the best multi-cuisine vegetarian food in Solapur. Enjoy our signature appetizers and a stunning rooftop ambiance at Jule Solapur.',
  keywords: ['Aroma Cafe', 'Rooftop Restaurant', 'Solapur', 'Vegetarian Food', 'Fine Dining', 'Aroma Jule'],
  icons: {
    icon: '/logo1.png',
    apple: '/logo1.png',
  },
  openGraph: {
    title: "Aroma Cafe - Taste the Best from the Rest",
    description: "Visit Solapur's favorite rooftop destination for classic food and quality time.",
    url: "https://aroma-cafe-solapur.vercel.app",
    siteName: "Aroma Cafe Solapur",
    images: [
      {
        url: "/aroma-1.webp",
        width: 1200,
        height: 630,
        alt: "Aroma Cafe Solapur",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-background">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}