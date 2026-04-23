"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Check, Cpu, Monitor, Headphones, Star } from "lucide-react"

const tiers = [
  {
    name: "Standard Gaming",
    price: "1,000 DA",
    unit: "/hour",
    description: "Perfect for casual gaming sessions",
    features: [
      "RTX 4070 GPU",
      "Intel i7-13700K",
      "240Hz Monitor",
      "32GB DDR5 RAM",
      "Mechanical Keyboard",
      "Gaming Mouse",
      "Basic Headset",
    ],
    specs: {
      gpu: "RTX 4070 12GB",
      cpu: "i7-13700K",
      refresh: "240Hz",
    },
    popular: false,
    buttonVariant: "outline" as const,
  },
  {
    name: "Pro Esports Tier",
    price: "1,500 DA",
    unit: "/hour",
    description: "Competition-ready hardware for serious gamers",
    features: [
      "RTX 5080 GPU",
      "Intel i9-14900K",
      "360Hz Monitor",
      "64GB DDR5 RAM",
      "Custom Mechanical KB",
      "Pro Gaming Mouse",
      "Studio Headset",
      "Priority Support",
    ],
    specs: {
      gpu: "RTX 5080 16GB",
      cpu: "i9-14900K",
      refresh: "360Hz",
    },
    popular: true,
    buttonVariant: "default" as const,
  },
  {
    name: "Private Streamer Pod",
    price: "2,000 DA",
    unit: "/hour",
    description: "Fully equipped streaming suite",
    features: [
      "RTX 5090 GPU",
      "Intel i9-14900KS",
      "4K + 360Hz Dual Setup",
      "128GB DDR5 RAM",
      "Stream Deck XL",
      "Pro Audio Setup",
      "Ring Light & Cam",
      "Soundproofed Room",
    ],
    specs: {
      gpu: "RTX 5090 24GB",
      cpu: "i9-14900KS",
      refresh: "4K/360Hz",
    },
    popular: false,
    buttonVariant: "outline" as const,
  },
]

export function Pricing() {
  return (
    <section className="py-24 px-4" id="pricing">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-primary">Pricing</span> & Specs
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose your tier and dominate. All stations include high-speed 
            internet and premium peripherals.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              className={`relative rounded-2xl border ${
                tier.popular
                  ? "border-primary/50 bg-primary/5"
                  : "border-border/50 bg-card/50"
              } backdrop-blur-sm p-8 flex flex-col`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                    <Star className="w-4 h-4" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">{tier.name}</h3>
                <p className="text-sm text-muted-foreground">{tier.description}</p>
              </div>

              <div className="mb-6">
                <span className="text-5xl font-bold">{tier.price}</span>
                <span className="text-muted-foreground">{tier.unit}</span>
              </div>

              {/* Specs badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary/10 text-secondary text-sm">
                  <Cpu className="w-3.5 h-3.5" />
                  {tier.specs.gpu}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-sm">
                  <Monitor className="w-3.5 h-3.5" />
                  {tier.specs.refresh}
                </span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={tier.buttonVariant}
                className={`w-full py-6 ${
                  tier.popular
                    ? "glow-violet bg-primary hover:bg-primary/90"
                    : "border-primary/30 hover:bg-primary/10"
                }`}
              >
                <Headphones className="w-4 h-4 mr-2" />
                Book Now
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
