import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CreditFlow - Soluciones Financieras Innovadoras', // Replace with your actual project title
  description: 'CreditFlow ofrece soluciones financieras innovadoras para optimizar la gestión de crédito y flujo de caja de tu empresa.', // Replace with your actual project description
  generator: 'v0.app', // Keep if relevant, or remove if not needed
  keywords: 'crédito, finanzas, flujo de caja, gestión financiera, soluciones empresariales', // Add relevant keywords
  authors: [{ name: 'CreditFlow Team' }], // Add authors
  creator: 'CreditFlow Team', // Add creator
  publisher: 'CreditFlow Inc.', // Add publisher
  openGraph: {
    title: 'CreditFlow - Soluciones Financieras Innovadoras',
    description: 'CreditFlow ofrece soluciones financieras innovadoras para optimizar la gestión de crédito y flujo de caja de tu empresa.',
    url: 'https://www.yourwebsite.com', // Replace with your actual website URL
    siteName: 'CreditFlow',
    images: [
      {
        url: 'https://www.yourwebsite.com/og-image.jpg', // Replace with a URL to your OG image
        width: 1200,
        height: 630,
        alt: 'CreditFlow - Soluciones Financieras',
      },
    ],
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CreditFlow - Soluciones Financieras Innovadoras',
    description: 'CreditFlow ofrece soluciones financieras innovadoras para optimizar la gestión de crédito y flujo de caja de tu empresa.',
    creator: '@yourtwitterhandle', // Replace with your Twitter handle
    images: ['https://www.yourwebsite.com/twitter-image.jpg'], // Replace with a URL to your Twitter image
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
