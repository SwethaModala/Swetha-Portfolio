"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"

const skillCategories = [
  {
    name: "AI/ML",
    skills: [
      { name: "Python", level: 92 },
      { name: "NLP (BERT embeddings)", level: 88 },
      { name: "Machine Learning", level: 86 },
      { name: "Resume Parsing", level: 82 },
      { name: "Cosine Similarity", level: 80 },
    ],
  },
  {
    name: "Generative AI Tools & Platforms",
    skills: [
      { name: "ChatGPT", level: 95 },
      { name: "Gemini AI", level: 90 },
      { name: "Claude AI", level: 88 },
      { name: "Google Veo", level: 85 },
      { name: "Google Flow", level: 82 },
    ],
  },
  {
    name: "Data & Tools",
    skills: [
      { name: "SQL", level: 85 },
      { name: "Data Analysis / EDA", level: 84 },
      { name: "Google Translate API", level: 78 },
      { name: "SpeechRecognition / gTTS", level: 76 },
      { name: "Git/GitHub", level: 88 },
    ],
  },
  {
    name: "Web / Dev",
    skills: [
      { name: "HTML", level: 80 },
      { name: "CSS", level: 82 },
      { name: "Node.js", level: 78 },
      { name: "JavaScript", level: 80 },
      { name: "React", level: 70 },
    ],
  },
  {
    name: "Soft Skills",
    skills: [
      { name: "Communication", level: 90 },
      { name: "Teamwork", level: 92 },
      { name: "Problem Solving", level: 90 },
      { name: "Collaboration", level: 88 },
      { name: "Adaptability", level: 88 },
    ],
  },
]

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-sm text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-secondary">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
        />
      </div>
    </div>
  )
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0]?.name ?? "AI/ML")
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-32 px-6"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/3 h-96 w-96 rounded-full bg-primary/10 blur-[128px]" />
        <div className="absolute bottom-1/3 right-0 h-96 w-96 rounded-full bg-accent/10 blur-[128px]" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-wider text-primary">
            My Skills
          </span>
          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
            <span className="text-balance">Technologies I </span>
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Work With
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            I&apos;m constantly learning and expanding my skill set to stay at the forefront of technology.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12 flex flex-wrap justify-center gap-4"
        >
          {skillCategories.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={`rounded-full px-6 py-3 text-sm font-medium transition-all ${
                activeCategory === category.name
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "glass-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Active category skills */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="glass-card col-span-full rounded-2xl p-8 lg:col-span-2"
          >
            <h3 className="mb-6 text-xl font-semibold text-foreground">
              {activeCategory}
            </h3>
            <div className="space-y-6">
              {skillCategories
                .find((c) => c.name === activeCategory)
                ?.skills.map((skill, index) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={index * 0.1}
                  />
                ))}
            </div>
          </motion.div>

          {/* Skill badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass-card rounded-2xl p-8"
          >
            <h3 className="mb-6 text-xl font-semibold text-foreground">All Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Python",
                "NLP (BERT embeddings)",
                "Machine Learning",
                "Resume Parsing",
                "Cosine Similarity",
                "ChatGPT",
                "Gemini AI",
                "Claude AI",
                "Google Veo",
                "Google Flow",
                "SQL",
                "Data Analysis / EDA",
                "Google Translate API",
                "SpeechRecognition / gTTS",
                "Git/GitHub",
                "HTML",
                "CSS",
              ].map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                  className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm text-primary transition-all hover:bg-primary/20"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
