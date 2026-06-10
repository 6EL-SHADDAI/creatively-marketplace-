import type { Metadata } from 'next'
import './globals.css'
import { UserProvider } from '@/context/UserContext'
import { ApplicationsProvider } from '@/context/ApplicationsContext'
import { BrandListingsProvider } from '@/context/BrandListingsContext'

export const metadata: Metadata = {
  title: 'Creatively — Where creative work gets done',
  description: 'Find talent. Find shoots. Get booked. The creative marketplace for South Africa.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <UserProvider>
          <ApplicationsProvider>
            <BrandListingsProvider>
              {children}
            </BrandListingsProvider>
          </ApplicationsProvider>
        </UserProvider>
      </body>
    </html>
  )
}
