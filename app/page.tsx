import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Benefits } from "@/components/benefits"
import { Courses } from "@/components/courses"
import { Methodology } from "@/components/methodology"
import { Testimonials } from "@/components/testimonials"
import { Teachers } from "@/components/teachers"
import { CallToAction } from "@/components/call-to-action"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Benefits />
      <Courses />
      <Methodology />
      <Testimonials />
      <Teachers />
      <CallToAction />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
