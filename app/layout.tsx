import type { Metadata } from 'next'
import { Geist, Geist_Mono, Inter, Sora } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ subsets: ["latin"], variable: '--font-sans' });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: '--font-mono' });
const inter = Inter({ subsets: ["latin"], variable: '--font-heading' });
const sora = Sora({ subsets: ["latin"], variable: '--font-accent' });

export const metadata: Metadata = {
  title: 'Restorative Psych Wellness Center',
  description: 'Comprehensive psychiatric and addiction recovery services with compassionate, evidence-based care',
  icons: {
    icon: [
      {
        url: '/logo-01.png',
      },
    ],
    apple: '/logo-01.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${inter.variable} ${sora.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}