"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Monitor, Gamepad2, Coffee, Trophy, MapPin, Zap, Cpu, Wifi } from "lucide-react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    id: 1,
    type: "title",
    title: "Nexus Grid",
    subtitle: "Premier Cyber Café & Esports Lounge",
    description: "A Web Development Project",
    icon: Gamepad2,
  },
  {
    id: 2,
    type: "content",
    title: "Project Overview",
    icon: Monitor,
    points: [
      "A modern landing page for a high-end gaming café",
      "Located in Algiers, Algeria",
      "Combines gaming stations with café services",
      "Targets competitive gamers and content creators",
    ],
  },
  {
    id: 3,
    type: "content",
    title: "Website Sections",
    icon: Zap,
    points: [
      "Hero Section - Eye-catching introduction with call-to-action",
      "Live Status Dashboard - Real-time availability and speeds",
      "Pricing Tiers - Three gaming packages (1,000 - 2,000 DA/hour)",
      "Café Menu - Drinks and snacks for gamers",
      "Events & Tournaments - Upcoming gaming competitions",
      "Location & Contact - Find us in Algiers",
    ],
  },
  {
    id: 4,
    type: "features",
    title: "Key Features",
    icon: Cpu,
    features: [
      { title: "RTX 50-Series GPUs", desc: "Latest NVIDIA graphics cards" },
      { title: "360Hz Monitors", desc: "Ultra-smooth competitive gaming" },
      { title: "1 Gbps Fiber", desc: "Lightning-fast internet speeds" },
      { title: "Private Streamer Pods", desc: "Professional streaming setup" },
    ],
  },
  {
    id: 5,
    type: "content",
    title: "Design Choices",
    icon: Monitor,
    points: [
      "Dark Mode Aesthetic - Deep charcoal backgrounds",
      "Neon Accents - Violet and cyan color scheme",
      "Glassmorphism UI - Modern frosted glass effects",
      "Smooth Animations - Framer Motion scroll reveals",
      "Responsive Design - Works on mobile and desktop",
    ],
  },
  {
    id: 6,
    type: "content",
    title: "Technologies Used",
    icon: Cpu,
    points: [
      "Next.js - React framework for web applications",
      "TypeScript - Type-safe JavaScript",
      "Tailwind CSS - Utility-first styling",
      "Framer Motion - Animation library",
      "Lucide React - Icon library",
    ],
  },
  {
    id: 7,
    type: "content",
    title: "Target Audience",
    icon: Gamepad2,
    points: [
      "Competitive esports players",
      "Content creators and streamers",
      "Casual gamers looking for premium experience",
      "Gaming communities and teams",
      "Tournament organizers",
    ],
  },
  {
    id: 8,
    type: "pricing",
    title: "Pricing Structure",
    icon: Wifi,
    tiers: [
      { name: "Standard Gaming", price: "1,000 DA", features: ["RTX 5070 GPU", "240Hz Monitor"] },
      { name: "Pro Esports", price: "1,500 DA", features: ["RTX 5080 GPU", "360Hz Monitor"] },
      { name: "Streamer Pod", price: "2,000 DA", features: ["RTX 5090 GPU", "Full Studio Setup"] },
    ],
  },
  {
    id: 9,
    type: "content",
    title: "Café Services",
    icon: Coffee,
    points: [
      "Energy drinks and specialty coffee",
      "Quick snacks and full meals",
      "Gamer Fuel packs for extended sessions",
      "Comfortable lounge areas",
    ],
  },
  {
    id: 10,
    type: "content",
    title: "Events & Community",
    icon: Trophy,
    points: [
      "Weekly gaming tournaments",
      "Cash prizes up to 500,000 DA",
      "Multiple game titles supported",
      "Community Discord server",
      "Professional coaching sessions",
    ],
  },
  {
    id: 11,
    type: "location",
    title: "Location",
    icon: MapPin,
    address: "45 Rue Didouche Mourad",
    city: "Algiers, Algeria 16000",
    phone: "+213 21 123 456",
    hours: "Open 24/7",
  },
  {
    id: 12,
    type: "end",
    title: "Thank You!",
    subtitle: "Questions?",
    description: "Visit our website to explore more",
    icon: Gamepad2,
  },
]

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const slide = slides[currentSlide]
  const Icon = slide.icon

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Progress bar */}
      <div className="h-1 bg-muted">
        <motion.div
          className="h-full bg-gradient-to-r from-violet-500 to-cyan-500"
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Slide content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-5xl"
          >
            {/* Title Slide */}
            {slide.type === "title" && (
              <div className="text-center space-y-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="w-32 h-32 mx-auto rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center"
                >
                  <Icon className="w-16 h-16 text-white" />
                </motion.div>
                <h1 className="text-7xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  {slide.title}
                </h1>
                <p className="text-3xl text-muted-foreground">{slide.subtitle}</p>
                <p className="text-xl text-muted-foreground/70">{slide.description}</p>
              </div>
            )}

            {/* Content Slide */}
            {slide.type === "content" && (
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-violet-500/30 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-violet-400" />
                  </div>
                  <h2 className="text-5xl font-bold text-foreground">{slide.title}</h2>
                </div>
                <ul className="space-y-4 pl-4">
                  {slide.points?.map((point, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-2xl text-muted-foreground flex items-start gap-4"
                    >
                      <span className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 mt-3 shrink-0" />
                      {point}
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            {/* Features Slide */}
            {slide.type === "features" && (
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-violet-500/30 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-violet-400" />
                  </div>
                  <h2 className="text-5xl font-bold text-foreground">{slide.title}</h2>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  {slide.features?.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm"
                    >
                      <h3 className="text-2xl font-semibold text-foreground mb-2">{feature.title}</h3>
                      <p className="text-lg text-muted-foreground">{feature.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Pricing Slide */}
            {slide.type === "pricing" && (
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-violet-500/30 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-violet-400" />
                  </div>
                  <h2 className="text-5xl font-bold text-foreground">{slide.title}</h2>
                </div>
                <div className="grid grid-cols-3 gap-6">
                  {slide.tiers?.map((tier, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`p-6 rounded-2xl border backdrop-blur-sm ${
                        index === 1
                          ? "bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border-violet-500/50"
                          : "bg-card/50 border-border/50"
                      }`}
                    >
                      <h3 className="text-xl font-semibold text-foreground mb-2">{tier.name}</h3>
                      <p className="text-3xl font-bold text-violet-400 mb-4">{tier.price}<span className="text-lg text-muted-foreground">/hr</span></p>
                      <ul className="space-y-2">
                        {tier.features.map((f, i) => (
                          <li key={i} className="text-muted-foreground flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Location Slide */}
            {slide.type === "location" && (
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-violet-500/30 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-violet-400" />
                  </div>
                  <h2 className="text-5xl font-bold text-foreground">{slide.title}</h2>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div className="p-8 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm space-y-6">
                    <div>
                      <p className="text-lg text-muted-foreground mb-1">Address</p>
                      <p className="text-2xl font-semibold text-foreground">{slide.address}</p>
                      <p className="text-xl text-foreground">{slide.city}</p>
                    </div>
                    <div>
                      <p className="text-lg text-muted-foreground mb-1">Phone</p>
                      <p className="text-2xl font-semibold text-foreground">{slide.phone}</p>
                    </div>
                    <div>
                      <p className="text-lg text-muted-foreground mb-1">Hours</p>
                      <p className="text-2xl font-semibold text-cyan-400">{slide.hours}</p>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-gradient-to-br from-violet-500/10 to-cyan-500/10 border border-border/50 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-violet-400 mx-auto mb-4" />
                      <p className="text-muted-foreground">Algiers, Algeria</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* End Slide */}
            {slide.type === "end" && (
              <div className="text-center space-y-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="w-32 h-32 mx-auto rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center"
                >
                  <Icon className="w-16 h-16 text-white" />
                </motion.div>
                <h1 className="text-7xl font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  {slide.title}
                </h1>
                <p className="text-4xl text-foreground">{slide.subtitle}</p>
                <p className="text-xl text-muted-foreground">{slide.description}</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="p-6 flex items-center justify-between border-t border-border/50">
        <Button
          variant="outline"
          size="lg"
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="gap-2"
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </Button>

        <div className="flex items-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-gradient-to-r from-violet-500 to-cyan-500 w-8"
                  : "bg-muted hover:bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>

        <Button
          variant="outline"
          size="lg"
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="gap-2"
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-24 right-8 text-sm text-muted-foreground">
        {currentSlide + 1} / {slides.length}
      </div>
    </div>
  )
}
