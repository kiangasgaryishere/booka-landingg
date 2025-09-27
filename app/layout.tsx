import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "بوکا - یادگیری لذت بخش کتاب‌ها | Booka - Enjoyable Book Learning",
  description:
    "یادگیری لذت بخش کتاب‌ها به صورت سریع و موثر با بوکا. پلتفرم هوشمند یادگیری فارسی با بازی‌سازی و رقابت اجتماعی.",
  generator: "v0.app",
  keywords: "یادگیری فارسی, کتاب, بوکا, آموزش, بازی‌سازی, Persian learning, book learning",
  openGraph: {
    title: "بوکا - یادگیری لذت بخش کتاب‌ها",
    description: "یادگیری لذت بخش کتاب‌ها به صورت سریع و موثر",
    type: "website",
    locale: "fa_IR",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense>
          {children}
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
