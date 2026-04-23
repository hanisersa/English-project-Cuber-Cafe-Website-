"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Calendar, Users, Trophy, Clock, ChevronRight } from "lucide-react"

const events = [
  {
    title: "Valorant Weekly Showdown",
    date: "Every Friday",
    time: "7:00 PM",
    game: "Valorant",
    players: "32 slots",
    prize: "$500",
    status: "Open",
  },
  {
    title: "Street Fighter 6 Tournament",
    date: "April 27, 2026",
    time: "3:00 PM",
    game: "SF6",
    players: "16 slots",
    prize: "$300",
    status: "Open",
  },
  {
    title: "CS2 LAN Championship",
    date: "May 3, 2026",
    time: "12:00 PM",
    game: "CS2",
    players: "40 slots",
    prize: "$1,000",
    status: "Filling Fast",
  },
  {
    title: "League of Legends 5v5",
    date: "May 10, 2026",
    time: "2:00 PM",
    game: "LoL",
    players: "50 slots",
    prize: "$750",
    status: "Coming Soon",
  },
  {
    title: "Tekken 8 Monthly",
    date: "May 15, 2026",
    time: "6:00 PM",
    game: "Tekken 8",
    players: "24 slots",
    prize: "$400",
    status: "Coming Soon",
  },
]

export function Events() {
  return (
    <section className="py-24 px-4" id="events">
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
            Events & <span className="text-primary">Tournaments</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Compete locally, earn prizes, and join our growing esports community
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary/20" />

            {events.map((event, index) => (
              <motion.div
                key={event.title}
                className="relative flex gap-6 pb-8 last:pb-0"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                {/* Timeline dot */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl border border-primary/30 bg-card flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-primary" />
                  </div>
                </div>

                {/* Event card */}
                <div className="flex-1 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-6 hover:border-primary/30 transition-all duration-300 group">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1 group-hover:text-primary transition-colors">
                        {event.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" />
                          {event.date}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4" />
                          {event.time}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 text-sm rounded-full font-medium ${
                        event.status === "Open"
                          ? "bg-green-500/10 text-green-400 border border-green-500/20"
                          : event.status === "Filling Fast"
                          ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                          : "bg-muted text-muted-foreground border border-border"
                      }`}
                    >
                      {event.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mb-4">
                    <span className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-sm font-medium">
                      {event.game}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      {event.players}
                    </span>
                    <span className="text-sm font-semibold text-secondary">
                      Prize: {event.prize}
                    </span>
                  </div>

                  <Button
                    variant="ghost"
                    className="text-primary hover:text-primary hover:bg-primary/10 p-0 h-auto"
                  >
                    Register Now
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
