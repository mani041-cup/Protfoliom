import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

const BASE_URL = "https://your-domain.example"

export const metadata = {
  title: "M. Manikandan Saminathan | AI & ML Student Developer",
  description: "3D portfolio of M. Manikandan Saminathan, a CSE (AI & ML) student at Ramco Institute of Technology.",
  keywords: ["M. Manikandan Saminathan", "AI & ML", "C++", "Python", "Java", "3D portfolio"],
  authors: [{ name: "M. Manikandan Saminathan" }],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
