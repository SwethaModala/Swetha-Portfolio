import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-space'
})

export const metadata: Metadata = {
  title: 'Alex Chen | AI Developer & Creative Technologist',
  description: 'Portfolio of Alex Chen - AI Developer, Full Stack Developer, and Creative Technologist. Building the future with code and artificial intelligence.',
  keywords: ['AI Developer', 'Full Stack Developer', 'React', 'Next.js', 'Python', 'Machine Learning'],
  authors: [{ name: 'Alex Chen' }],
  openGraph: {
    title: 'Alex Chen | AI Developer & Creative Technologist',
    description: 'Building the future with code and artificial intelligence.',
    type: 'website',
  },
}

export const viewport = {
  themeColor: '#0a0a14',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
