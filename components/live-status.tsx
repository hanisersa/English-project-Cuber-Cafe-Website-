"use client"

import { motion } from "framer-motion"
import { Monitor, Wifi, Users, Clock } from "lucide-react"

const stats = [
  {
    icon: Monitor,
    value: "42/50",
    label: "PCs Available",
    status: "live",
  },
  {
    icon: Wifi,
    value: "1 Gbps",
    label: "Fiber Speed",
    status: "optimal",
  },
  {
    icon: Users,
    value: "8",
    label: "Active Players",
    status: "live",
  },
  {
    icon: Clock,
    value: "24/7",
    label: "Always Open",
    status: "active",
  },
]

export function LiveStatus() {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <motion.div
          className="relative rounded-2xl border border-glass-border bg-glass backdrop-blur-xl p-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <div className="absolute inset-0 w-3 h-3 rounded-full bg-green-500 animate-ping" />
              </div>
              <h2 className="text-xl font-semibold">Live Status Dashboard</h2>
            </div>
            <span className="text-sm text-muted-foreground">Updated just now</span>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="relative group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <stat.icon className="w-5 h-5 text-primary" />
                    </div>
                    {stat.status === "live" && (
                      <span className="px-2 py-0.5 text-xs rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                        Live
                      </span>
                    )}
                    {stat.status === "optimal" && (
                      <span className="px-2 py-0.5 text-xs rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                        Optimal
                      </span>
                    )}
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Speed bar */}
          <motion.div
            className="mt-8 p-4 rounded-xl border border-border/50 bg-card/30"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">Current Network Load</span>
              <span className="text-sm font-medium text-secondary">16%</span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                initial={{ width: 0 }}
                whileInView={{ width: "16%" }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, duration: 1, ease: "easeOut" }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
