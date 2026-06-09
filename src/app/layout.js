export const metadata = {
  title: '학원 노동법 Q&A',
  description: '학원 운영자를 위한 노동법 안내 서비스',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
