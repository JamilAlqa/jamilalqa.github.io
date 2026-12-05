"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GradientButton } from "@/components/ui/gradient-button"
import { GradientText } from "@/components/ui/gradient-text"
import ProjectMotif, { type MotifName } from "@/components/project-motif"
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react"

type Project = {
  title: string
  tagline: string
  description: string
  motif: MotifName
  // Each palette is the one the project uses in its own design system.
  palette: { bg: string; accent: string; ink: string }
  kind: string
  version: string
  meta: string
  tags: string[]
}

const projects: Project[] = [
  {
    title: "Damodi",
    tagline: "Business travel on autopilot.",
    description:
      "An AI-powered corporate travel platform that autonomously plans, books, and manages multimodal business travel. As Tech Lead I built the machine learning model behind its user preference prediction and automated journey booking, and directed the team that launched the companion app on iOS and Android. I also trained a large language model to review grant applications and suggest improvements.",
    motif: "network",
    palette: { bg: "#D9F0E2", accent: "#167F3D", ink: "#082814" },
    kind: "Product",
    version: "Live",
    meta: "damodi.io",
    tags: ["Python", "Machine Learning", "LLMs", "Node.js", "Flutter", "AWS"],
  },
  {
    title: "Motive",
    tagline: "The cool wagon market, in real time.",
    description:
      "A live automotive marketplace built around real dealer inventory and pricing rather than a static catalog. Browse the market overview, drill into a full live market for any model, and search live listings — every page reflects what's actually for sale right now.",
    motif: "wheel",
    palette: { bg: "#DCE7FF", accent: "#1E3FBF", ink: "#0B1840" },
    kind: "Product",
    version: "v0.2",
    meta: "Started Jun 2026",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Visor API"],
  },
  {
    title: "Spark",
    tagline: "A home for ideas in the open.",
    description:
      "Every idea — product, research, concept, or conversation — gets a living page: its story, demos, decisions, and team, backed by a timestamped history. Forks carry lineage, so sharing early becomes your proof rather than your risk.",
    motif: "bolt",
    palette: { bg: "#FFE3D3", accent: "#B33B12", ink: "#3A1505" },
    kind: "Concept",
    version: "v0.4",
    meta: "Started Jun 2026",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Savour",
    tagline: "Restaurant discovery, swipe-style.",
    description:
      "A dating-app-inspired way to find where to eat: swipe through restaurants matched to your cuisine, price range, distance, and available time slots, then request a reservation straight from a match. Also in development as a native mobile app.",
    motif: "steam",
    palette: { bg: "#FFF0C2", accent: "#9A6B00", ink: "#3C2A00" },
    kind: "Product",
    version: "v0.1",
    meta: "Started 2026",
    tags: ["Next.js", "React", "Tailwind CSS", "Expo"],
  },
]

export default function ProjectShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const constraintsRef = useRef(null)
  const project = projects[currentIndex]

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
                <div className="grid md:grid-cols-[2fr_3fr] items-stretch">
                  <div
                    className="relative flex flex-col justify-between gap-8 p-8 md:p-10"
                    style={{ backgroundColor: project.palette.bg }}
                  >
                    <div
                      className="flex items-center justify-between font-mono text-xs tracking-[0.2em]"
                      style={{ color: project.palette.accent }}
                    >
                      <span className="uppercase">{project.kind}</span>
                      <span>{project.version}</span>
                    </div>
                    <motion.div
                      className="mx-auto h-28 w-28 md:h-40 md:w-40"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 180, damping: 18 }}
                      whileHover={{ scale: 1.06, rotate: -3 }}
                    >
                      <ProjectMotif name={project.motif} color={project.palette.accent} />
                    </motion.div>
                    <p className="font-mono text-xs opacity-70" style={{ color: project.palette.ink }}>
                      {project.meta}
                    </p>
                  </div>
                  <div className="p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      <motion.h3
                        className="text-2xl font-bold mb-3 font-heading"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <GradientText variant={currentIndex === 0 ? "default" : "accent"}>
                          {project.title}
                        </GradientText>
                      </motion.h3>
                      <motion.p
                        className="text-lg mb-3 font-heading text-gradient-accent"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                      >
                        {project.tagline}
                      </motion.p>
                      <motion.p
                        className="text-muted-foreground mb-6 font-sans"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        {project.description}
                      </motion.p>
                      <motion.div
                        className="flex flex-wrap gap-2 mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        {project.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="transition-colors cursor-pointer shadow-sm font-mono"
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
          {projects.map((item, index) => (
            <motion.button
              key={item.title}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full ${index === currentIndex ? "" : "bg-muted-foreground/30"}`}
              style={index === currentIndex ? { backgroundColor: item.palette.accent } : undefined}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Go to ${item.title}`}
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
