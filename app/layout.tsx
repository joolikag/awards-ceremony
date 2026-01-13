import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '우리들만의 시상식',
  description: '캠핑 커뮤니티 시상식',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="bg-[#0F0F0F] min-h-screen text-white">
        {children}
      </body>
    </html>
  )
}

