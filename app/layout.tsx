import type { Metadata, Viewport } from 'next'
import { Inter, Instrument_Serif, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import './styles/globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif-display',
  display: 'swap',
})
const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono-code', display: 'swap' })

export const metadata: Metadata = {
  title: 'Arun Pandey — Full Stack Developer',
  description:
    'Full Stack Developer building secure, scalable products with React, Node.js, TypeScript, FastAPI and Web3.',
  keywords: ['Arun Pandey', 'Full Stack Developer', 'MERN', 'React', 'Node.js', 'FastAPI', 'Web3', 'TypeScript'],
  authors: [{ name: 'Arun Pandey' }],
  openGraph: {
    title: 'Arun Pandey — Full Stack Developer',
    description: 'Secure, scalable products across MERN, FastAPI and Web3.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#f7f6f2',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${inter.variable} ${serif.variable} ${grotesk.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
