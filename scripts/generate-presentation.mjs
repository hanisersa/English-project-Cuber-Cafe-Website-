import pptxgen from "pptxgenjs";
import fs from "fs";
import path from "path";

// Create presentation
const pres = new pptxgen();

// Set presentation properties
pres.author = "Nexus Grid Team";
pres.title = "Nexus Grid - Cyber Café & Esports Lounge";
pres.subject = "English Class Project Presentation";
pres.company = "Nexus Grid";

// Define colors
const colors = {
  background: "0a0a0f",
  primary: "8b5cf6",
  accent: "06b6d4",
  text: "ffffff",
  muted: "a1a1aa",
};

// Slide 1: Title Slide
let slide1 = pres.addSlide();
slide1.background = { color: colors.background };
slide1.addText("NEXUS GRID", {
  x: 0.5,
  y: 2.0,
  w: "90%",
  h: 1.2,
  fontSize: 54,
  bold: true,
  color: colors.primary,
  align: "center",
});
slide1.addText("Premier Cyber Café & Esports Lounge", {
  x: 0.5,
  y: 3.2,
  w: "90%",
  h: 0.6,
  fontSize: 24,
  color: colors.accent,
  align: "center",
});
slide1.addText("English Class Project Presentation", {
  x: 0.5,
  y: 4.2,
  w: "90%",
  h: 0.5,
  fontSize: 18,
  color: colors.muted,
  align: "center",
});
slide1.addText("Algiers, Algeria", {
  x: 0.5,
  y: 4.8,
  w: "90%",
  h: 0.5,
  fontSize: 16,
  color: colors.muted,
  align: "center",
});

// Slide 2: Project Overview
let slide2 = pres.addSlide();
slide2.background = { color: colors.background };
slide2.addText("Project Overview", {
  x: 0.5,
  y: 0.5,
  w: "90%",
  h: 0.8,
  fontSize: 36,
  bold: true,
  color: colors.primary,
});
slide2.addText(
  "Nexus Grid is a modern landing page designed for a premium cyber café and esports lounge located in Algiers, Algeria.\n\nThe website showcases gaming services, café offerings, upcoming tournaments, and provides an immersive digital experience that reflects the high-tech nature of the business.",
  {
    x: 0.5,
    y: 1.5,
    w: "90%",
    h: 3.0,
    fontSize: 20,
    color: colors.text,
    align: "left",
    valign: "top",
  }
);

// Slide 3: Website Sections
let slide3 = pres.addSlide();
slide3.background = { color: colors.background };
slide3.addText("Website Sections", {
  x: 0.5,
  y: 0.5,
  w: "90%",
  h: 0.8,
  fontSize: 36,
  bold: true,
  color: colors.primary,
});

const sections = [
  "Hero Section - Bold headline with animated background",
  "Live Status Dashboard - Real-time station availability",
  "Pricing & Specs - Three-tier gaming stations",
  "Café Menu - Food and drinks with tabbed interface",
  "Events & Tournaments - Upcoming competitions",
  "Location & Footer - Contact info and map",
];

sections.forEach((section, index) => {
  slide3.addText(`• ${section}`, {
    x: 0.8,
    y: 1.5 + index * 0.6,
    w: "85%",
    h: 0.5,
    fontSize: 18,
    color: colors.text,
  });
});

// Slide 4: Key Features
let slide4 = pres.addSlide();
slide4.background = { color: colors.background };
slide4.addText("Key Features", {
  x: 0.5,
  y: 0.5,
  w: "90%",
  h: 0.8,
  fontSize: 36,
  bold: true,
  color: colors.primary,
});

const features = [
  "NVIDIA RTX 50-Series GPUs",
  "360Hz Gaming Monitors",
  "1 Gbps Fiber Internet",
  "Professional Streaming Equipment",
  "Ergonomic Gaming Chairs",
  "24/7 Operation",
];

features.forEach((feature, index) => {
  const col = index % 2;
  const row = Math.floor(index / 2);
  slide4.addText(`✓ ${feature}`, {
    x: 0.5 + col * 4.5,
    y: 1.5 + row * 0.8,
    w: 4.2,
    h: 0.6,
    fontSize: 18,
    color: colors.accent,
  });
});

// Slide 5: Design Choices
let slide5 = pres.addSlide();
slide5.background = { color: colors.background };
slide5.addText("Design Choices", {
  x: 0.5,
  y: 0.5,
  w: "90%",
  h: 0.8,
  fontSize: 36,
  bold: true,
  color: colors.primary,
});

slide5.addText("Dark Mode Aesthetic", {
  x: 0.5,
  y: 1.5,
  w: "90%",
  h: 0.5,
  fontSize: 22,
  bold: true,
  color: colors.accent,
});
slide5.addText("Deep charcoal backgrounds create an immersive gaming atmosphere", {
  x: 0.5,
  y: 2.0,
  w: "90%",
  h: 0.5,
  fontSize: 16,
  color: colors.muted,
});

slide5.addText("Neon Accents", {
  x: 0.5,
  y: 2.7,
  w: "90%",
  h: 0.5,
  fontSize: 22,
  bold: true,
  color: colors.accent,
});
slide5.addText("Violet and cyan colors reflect modern gaming culture", {
  x: 0.5,
  y: 3.2,
  w: "90%",
  h: 0.5,
  fontSize: 16,
  color: colors.muted,
});

slide5.addText("Glassmorphism UI", {
  x: 0.5,
  y: 3.9,
  w: "90%",
  h: 0.5,
  fontSize: 22,
  bold: true,
  color: colors.accent,
});
slide5.addText("Frosted glass effects add depth and modern appeal", {
  x: 0.5,
  y: 4.4,
  w: "90%",
  h: 0.5,
  fontSize: 16,
  color: colors.muted,
});

// Slide 6: Technologies Used
let slide6 = pres.addSlide();
slide6.background = { color: colors.background };
slide6.addText("Technologies Used", {
  x: 0.5,
  y: 0.5,
  w: "90%",
  h: 0.8,
  fontSize: 36,
  bold: true,
  color: colors.primary,
});

const technologies = [
  { name: "Next.js", desc: "React framework for web applications" },
  { name: "TypeScript", desc: "Type-safe JavaScript" },
  { name: "Tailwind CSS", desc: "Utility-first CSS framework" },
  { name: "Framer Motion", desc: "Animation library for React" },
  { name: "Lucide Icons", desc: "Beautiful open-source icons" },
  { name: "Shadcn/ui", desc: "Reusable UI components" },
];

technologies.forEach((tech, index) => {
  const col = index % 2;
  const row = Math.floor(index / 2);
  slide6.addText(tech.name, {
    x: 0.5 + col * 4.5,
    y: 1.5 + row * 1.0,
    w: 4.2,
    h: 0.4,
    fontSize: 20,
    bold: true,
    color: colors.accent,
  });
  slide6.addText(tech.desc, {
    x: 0.5 + col * 4.5,
    y: 1.9 + row * 1.0,
    w: 4.2,
    h: 0.4,
    fontSize: 14,
    color: colors.muted,
  });
});

// Slide 7: Target Audience
let slide7 = pres.addSlide();
slide7.background = { color: colors.background };
slide7.addText("Target Audience", {
  x: 0.5,
  y: 0.5,
  w: "90%",
  h: 0.8,
  fontSize: 36,
  bold: true,
  color: colors.primary,
});

const audiences = [
  "Competitive esports players seeking premium hardware",
  "Content creators and streamers needing professional setups",
  "Casual gamers looking for a social gaming experience",
  "Tournament organizers and gaming communities",
  "Young professionals aged 16-35",
];

audiences.forEach((audience, index) => {
  slide7.addText(`• ${audience}`, {
    x: 0.8,
    y: 1.5 + index * 0.7,
    w: "85%",
    h: 0.6,
    fontSize: 18,
    color: colors.text,
  });
});

// Slide 8: Pricing Structure
let slide8 = pres.addSlide();
slide8.background = { color: colors.background };
slide8.addText("Pricing Structure", {
  x: 0.5,
  y: 0.5,
  w: "90%",
  h: 0.8,
  fontSize: 36,
  bold: true,
  color: colors.primary,
});

const tiers = [
  { name: "Standard Gaming", price: "1,000 DA/hr", features: "RTX 5070, 240Hz, Fiber" },
  { name: "Pro Esports Tier", price: "1,500 DA/hr", features: "RTX 5080, 360Hz, Priority" },
  { name: "Private Streamer Pod", price: "2,000 DA/hr", features: "RTX 5090, Full Studio" },
];

tiers.forEach((tier, index) => {
  const xPos = 0.5 + index * 3.1;
  
  slide8.addShape(pres.ShapeType.rect, {
    x: xPos,
    y: 1.5,
    w: 2.9,
    h: 2.5,
    fill: { color: "1a1a2e" },
    line: { color: index === 1 ? colors.primary : "333344", width: 2 },
  });
  
  slide8.addText(tier.name, {
    x: xPos,
    y: 1.6,
    w: 2.9,
    h: 0.5,
    fontSize: 16,
    bold: true,
    color: colors.text,
    align: "center",
  });
  
  slide8.addText(tier.price, {
    x: xPos,
    y: 2.2,
    w: 2.9,
    h: 0.6,
    fontSize: 22,
    bold: true,
    color: colors.accent,
    align: "center",
  });
  
  slide8.addText(tier.features, {
    x: xPos + 0.1,
    y: 2.9,
    w: 2.7,
    h: 0.8,
    fontSize: 12,
    color: colors.muted,
    align: "center",
  });
});

// Slide 9: Café Services
let slide9 = pres.addSlide();
slide9.background = { color: colors.background };
slide9.addText("Café Services", {
  x: 0.5,
  y: 0.5,
  w: "90%",
  h: 0.8,
  fontSize: 36,
  bold: true,
  color: colors.primary,
});

slide9.addText("Fuel (Drinks)", {
  x: 0.5,
  y: 1.4,
  w: 4.0,
  h: 0.5,
  fontSize: 22,
  bold: true,
  color: colors.accent,
});

const drinks = ["Energy Drinks", "Nitro Cold Brew", "Espresso Shots", "Specialty Lattes"];
drinks.forEach((drink, index) => {
  slide9.addText(`• ${drink}`, {
    x: 0.7,
    y: 1.9 + index * 0.5,
    w: 4.0,
    h: 0.4,
    fontSize: 16,
    color: colors.text,
  });
});

slide9.addText("Snacks & Meals", {
  x: 5.0,
  y: 1.4,
  w: 4.0,
  h: 0.5,
  fontSize: 22,
  bold: true,
  color: colors.accent,
});

const snacks = ["Loaded Nachos", "Pizza Slices", "Chicken Tenders", "Gamer Bowls"];
snacks.forEach((snack, index) => {
  slide9.addText(`• ${snack}`, {
    x: 5.2,
    y: 1.9 + index * 0.5,
    w: 4.0,
    h: 0.4,
    fontSize: 16,
    color: colors.text,
  });
});

// Slide 10: Events & Community
let slide10 = pres.addSlide();
slide10.background = { color: colors.background };
slide10.addText("Events & Community", {
  x: 0.5,
  y: 0.5,
  w: "90%",
  h: 0.8,
  fontSize: 36,
  bold: true,
  color: colors.primary,
});

const events = [
  { game: "Valorant Championship", prize: "50,000 DA Prize Pool" },
  { game: "Street Fighter 6 Weekly", prize: "15,000 DA Prize Pool" },
  { game: "CS2 Pro League", prize: "75,000 DA Prize Pool" },
  { game: "League of Legends Cup", prize: "40,000 DA Prize Pool" },
];

events.forEach((event, index) => {
  slide10.addText(event.game, {
    x: 0.8,
    y: 1.5 + index * 0.8,
    w: 5.0,
    h: 0.4,
    fontSize: 18,
    bold: true,
    color: colors.text,
  });
  slide10.addText(event.prize, {
    x: 6.0,
    y: 1.5 + index * 0.8,
    w: 3.0,
    h: 0.4,
    fontSize: 16,
    color: colors.accent,
  });
});

// Slide 11: Location
let slide11 = pres.addSlide();
slide11.background = { color: colors.background };
slide11.addText("Location", {
  x: 0.5,
  y: 0.5,
  w: "90%",
  h: 0.8,
  fontSize: 36,
  bold: true,
  color: colors.primary,
});

slide11.addText("Find Us in Algiers", {
  x: 0.5,
  y: 1.5,
  w: "90%",
  h: 0.5,
  fontSize: 24,
  color: colors.accent,
  align: "center",
});

slide11.addText("45 Rue Didouche Mourad\nAlgiers, Algeria 16000", {
  x: 0.5,
  y: 2.2,
  w: "90%",
  h: 1.0,
  fontSize: 20,
  color: colors.text,
  align: "center",
});

slide11.addText("Phone: +213 21 123 456\nEmail: info@nexusgrid.dz\nOpen 24/7", {
  x: 0.5,
  y: 3.4,
  w: "90%",
  h: 1.2,
  fontSize: 18,
  color: colors.muted,
  align: "center",
});

// Slide 12: Thank You
let slide12 = pres.addSlide();
slide12.background = { color: colors.background };
slide12.addText("Thank You!", {
  x: 0.5,
  y: 2.0,
  w: "90%",
  h: 1.0,
  fontSize: 48,
  bold: true,
  color: colors.primary,
  align: "center",
});
slide12.addText("Questions?", {
  x: 0.5,
  y: 3.2,
  w: "90%",
  h: 0.6,
  fontSize: 28,
  color: colors.accent,
  align: "center",
});
slide12.addText("Visit the live website to see the full experience", {
  x: 0.5,
  y: 4.2,
  w: "90%",
  h: 0.5,
  fontSize: 18,
  color: colors.muted,
  align: "center",
});

// Ensure public directory exists
const publicDir = path.join(process.cwd(), "public");
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// Save the presentation
const filePath = path.join(publicDir, "Nexus-Grid-Presentation.pptx");
pres.writeFile({ fileName: filePath })
  .then(() => {
    console.log("Presentation created successfully!");
    console.log(`File saved to: ${filePath}`);
  })
  .catch((err) => {
    console.error("Error creating presentation:", err);
  });
