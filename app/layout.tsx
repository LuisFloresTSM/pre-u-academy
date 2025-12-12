import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Academia Éxito | Tu ingreso a la universidad empieza aquí",
  description:
    "Prepárate para los exámenes de ingreso universitario con Academia Éxito. 95% de nuestros estudiantes ingresan a su primera opción. Clases intensivas, regulares y virtuales.",
  keywords: "academia, preuniversitario, examen de admisión, universidad, preparación, cursos",
    generator: 'v0.app'
}

export const viewport = {
  themeColor: "#1e3a8a",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
