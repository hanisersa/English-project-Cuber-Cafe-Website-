import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { LiveStatus } from "@/components/live-status"
import { Pricing } from "@/components/pricing"
import { CafeMenu } from "@/components/cafe-menu"
import { Events } from "@/components/events"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <LiveStatus />
      <Pricing />
      <CafeMenu />
      <Events />
      <Footer />
    </main>
  )
}
