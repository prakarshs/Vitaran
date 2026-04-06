import './globals.css'
import type { Metadata } from 'next'
import { Roboto_Condensed  } from 'next/font/google'

const inter = Roboto_Condensed({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Vitaran - P2P File Sharing',
  description: 'Securely share files peer-to-peer',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <main className="bg-zinc-900 text-zinc-200 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}
