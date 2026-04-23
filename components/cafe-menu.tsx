"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Coffee, Utensils, Zap, Flame } from "lucide-react"

const menuData = {
  fuel: [
    { name: "Energy Surge", description: "Monster Energy, Red Bull, or G Fuel", price: "450 DA", icon: Zap, tag: "Popular" },
    { name: "Nitro Cold Brew", description: "Smooth, caffeinated, ready for action", price: "400 DA", icon: Coffee },
    { name: "Espresso Shot", description: "Double shot for maximum focus", price: "250 DA", icon: Coffee },
    { name: "Specialty Latte", description: "Vanilla, Caramel, or Mocha", price: "500 DA", icon: Coffee },
    { name: "Gamer Fuel Pack", description: "Energy drink + snack combo", price: "700 DA", icon: Zap, tag: "Value" },
    { name: "Hydration Station", description: "Electrolyte water or coconut water", price: "200 DA", icon: null },
  ],
  snacks: [
    { name: "Loaded Nachos", description: "Cheese, jalapeños, sour cream", price: "750 DA", icon: Flame, tag: "Hot" },
    { name: "Pizza Slice", description: "Pepperoni or Margherita", price: "550 DA", icon: Flame },
    { name: "Chicken Tenders", description: "Crispy with your choice of sauce", price: "850 DA", icon: Flame },
    { name: "Gamer Bowl", description: "Rice, protein, veggies, teriyaki", price: "1,100 DA", icon: null, tag: "Healthy" },
    { name: "Snack Box", description: "Chips, candy, cookies assortment", price: "600 DA", icon: null },
    { name: "Protein Bar", description: "Various flavors available", price: "350 DA", icon: null },
  ],
}

const tabs = [
  { id: "fuel", label: "Fuel", icon: Coffee },
  { id: "snacks", label: "Snacks", icon: Utensils },
]

export function CafeMenu() {
  const [activeTab, setActiveTab] = useState("fuel")

  return (
    <section className="py-24 px-4" id="menu">
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-secondary">Café</span> Menu
          </h2>
          <p className="text-muted-foreground text-lg">
            Stay fueled and focused with our gaming-optimized menu
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          className="flex justify-center gap-2 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary rounded-xl"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Menu Items */}
        <motion.div
          className="rounded-2xl border border-glass-border bg-glass backdrop-blur-xl p-6 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid gap-4"
            >
              {menuData[activeTab as keyof typeof menuData].map((item, index) => (
                <motion.div
                  key={item.name}
                  className="flex items-center justify-between p-4 rounded-xl border border-border/30 bg-card/30 hover:border-primary/30 hover:bg-card/50 transition-all duration-300"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                >
                  <div className="flex items-center gap-4">
                    {item.icon && (
                      <div className="p-2 rounded-lg bg-primary/10">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{item.name}</span>
                        {item.tag && (
                          <span className="px-2 py-0.5 text-xs rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  <span className="text-lg font-semibold text-primary">{item.price}</span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
