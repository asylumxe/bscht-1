import type { Metadata } from 'next'
import { Poppins, Crimson_Text } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _poppins = Poppins({ subsets: ["latin"], variable: "--font-poppins", weight: ["400", "500", "600", "700"] });
const _crimson = Crimson_Text({ subsets: ["latin"], variable: "--font-crimson", weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  title: 'Bayelsa State College of Health Technology | BYCOHTECH',
  description: 'Welcome to BYCOHTECH - Bayelsa State College of Health Technology, Otuogidi. Training future health professionals with excellence in education and innovation in healthcare since 2000.',
  keywords: 'BSCHT, BYCOHTECH, Bayelsa College of Health Technology, health education Nigeria, Otuogidi, Ogbia, healthcare training',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_poppins.variable} ${_crimson.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
