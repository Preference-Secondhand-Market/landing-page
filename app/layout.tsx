import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '취향 기반 중고거래 앱 - 곧 출시 예정',
  description: '취향에 맞는 상품을 쉽게 찾을 수 있는 중고거래 플랫폼. 실시간 채팅, 태그 기반 큐레이션, 관심상품 기능을 제공합니다.',
  keywords: '중고거래, 취향, 큐레이션, 안전거래, 실시간채팅',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}