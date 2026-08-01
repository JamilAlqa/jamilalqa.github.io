"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GradientButton } from "@/components/ui/gradient-button"
import { GradientText } from "@/components/ui/gradient-text"
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react"

export default function ProjectShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const constraintsRef = useRef(null)

  const projects = [
    {
      title: "Damodi",
      tagline: "Business travel on autopilot.",
      description:
        "An AI-powered corporate travel platform that autonomously plans, books, and manages multimodal business travel. As CTO I built the machine learning model behind its user preference prediction and automated journey booking, and directed the team that launched the companion app on iOS and Android. I also trained a large language model to review grant applications and suggest improvements.",
      image: "/projects/damodi.jpg",
      tags: ["Python", "Machine Learning", "LLMs", "Node.js", "Flutter", "AWS"],
      gradient: "from-emerald-600 to-blue-700",
      icon: "✈️",
    },
    {
      title: "Motive",
      tagline: "The cool wagon market, in real time.",
      description:
        "A live automotive marketplace built around real dealer inventory and pricing rather than a static catalog. Browse the market overview, drill into a full live market for any model, and search live listings — every page reflects what's actually for sale right now.",
      image: "/projects/motive.jpg",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Visor API"],
      gradient: "from-blue-600 to-indigo-700",
      icon: "🚗",
    },
    {
      title: "Spark",
      tagline: "A home for ideas in the open.",
      description:
        "Every idea — product, research, concept, or conversation — gets a living page: its story, demos, decisions, and team, backed by a timestamped history. Forks carry lineage, so sharing early becomes your proof rather than your risk.",
      image: "/projects/spark.jpg",
      tags: ["Next.js", "TypeScript", "Tailwind CSS"],
      gradient: "from-violet-600 to-indigo-800",
      icon: "💡",
    },
    {
      title: "Savour",
      tagline: "Restaurant discovery, swipe-style.",
      description:
        "A dating-app-inspired way to find where to eat: swipe through restaurants matched to your cuisine, price range, distance, and available time slots, then request a reservation straight from a match. Also in development as a native mobile app.",
      image: "/projects/savour.jpg",
      tags: ["Next.js", "React", "Tailwind CSS", "Expo"],
      gradient: "from-indigo-600 to-violet-700",
      icon: "🍽️",
    },
  ]

  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length)
  }

  const prevProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length)
  }

  return (
    <div className="relative" ref={constraintsRef}>
      <div className="overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-none shadow-lg bg-gradient-card overflow-hidden">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2 items-stretch">
                  <div
                    className={`relative flex items-center justify-center p-6 md:p-8 bg-gradient-to-br ${projects[currentIndex].gradient}`}
                  >
                    <motion.div
                      className="w-full overflow-hidden rounded-lg shadow-2xl ring-1 ring-white/25"
                      whileHover={{ scale: 1.03 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="flex items-center gap-1.5 bg-black/30 px-3 py-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                      </div>
                      <div className="relative aspect-video">
                        <Image
                          src={projects[currentIndex].image || "/placeholder.svg"}
                          alt={`${projects[currentIndex].title} screenshot`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </motion.div>
                  </div>
                  <div className="p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      <motion.h3
                        className="text-2xl font-bold mb-4 font-heading flex items-center gap-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <GradientText variant={currentIndex === 0 ? "default" : "accent"}>
                          {projects[currentIndex].title}
                        </GradientText>
                        <motion.span
                          className="text-2xl"
                          animate={{ rotate: [0, 5, -5, 5, 0] }}
                          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
                        >
                          {projects[currentIndex].icon}
                        </motion.span>
                      </motion.h3>
                      {projects[currentIndex].tagline && (
                        <motion.p
                          className="text-lg mb-3 font-heading text-gradient-accent"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.25 }}
                        >
                          {projects[currentIndex].tagline}
                        </motion.p>
                      )}
                      <motion.p
                        className="text-muted-foreground mb-6 font-sans"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        {projects[currentIndex].description}
                      </motion.p>
                      <motion.div
                        className="flex flex-wrap gap-2 mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        {projects[currentIndex].tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className={`hover:bg-${
                              currentIndex === 0 ? "blue" : "indigo"
                            }-500/10 transition-colors cursor-pointer shadow-sm font-mono`}
                          >
                            {tag}
                          </Badge>
                        ))}
                      </motion.div>
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <GradientButton
                        variant={currentIndex === 0 ? "default" : "accent"}
                        className="self-start flex items-center gap-2 rounded-full font-heading"
                      >
                        <span>View Case Study</span>
                        <ExternalLink className="h-4 w-4" />
                      </GradientButton>
                    </motion.div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center mt-8 gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={prevProject}
          aria-label="Previous project"
          className="hover:scale-110 transition-transform shadow-card hover:shadow-blue-glow rounded-full"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <div className="flex gap-2">
          {projects.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full ${
                index === currentIndex
                  ? index === 0
                    ? "bg-blue-600 shadow-blue-glow"
                    : "bg-indigo-600 shadow-purple-glow"
                  : "bg-muted-foreground/30"
              }`}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Go to project ${index + 1}`}
            />
          ))}
        </div>
        <Button
          variant="outline"
          size="icon"
          onClick={nextProject}
          aria-label="Next project"
          className="hover:scale-110 transition-transform shadow-card hover:shadow-blue-glow rounded-full"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
