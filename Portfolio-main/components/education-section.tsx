"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap } from "lucide-react"

type EducationItem = {
  id: number
  title: string
  institution: string
  college?: string
  cgpa?: string
  date: string
}

const educationItems: EducationItem[] = [
  {
    id: 1,
    title: "Bachelor of Technology",
    institution: "Computer Science & Engineering",
    college: "Vignan Institute of Technology and Science",
    cgpa: "9.01/10",
    date: "2022 - 2026",
  },
  {
    id: 2,
    title: "Board of Intermediate Education",
    institution: "MPC",
    college: "Gouthami Junior College",
    cgpa: "9.7/10",
    date: "2020 - 2022",
  },
  {
    id: 3,
    title: "Board of Secondary Education",
    institution: "General",
    college: "Sri Sravanthi Vidya Nikethan High School",
    cgpa: "10/10",
    date: "2019 - 2020",
  },
]

function TimelineItem({
  education,
  index,
  isLeft,
}: {
  education: EducationItem
  index: number
  isLeft: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <div
      ref={ref}
      className={`relative flex ${isLeft ? "md:justify-start" : "md:justify-end"} md:w-1/2 ${
        isLeft ? "md:pr-12" : "md:pl-12 md:ml-auto"
      }`}
    >
      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.3, delay: index * 0.1 }}
        className="absolute left-0 top-0 z-10 hidden h-4 w-4 rounded-full border-4 border-background bg-primary md:block"
        style={{
          left: isLeft ? "auto" : "-8px",
          right: isLeft ? "-8px" : "auto",
        }}
      />

      {/* Content card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="glass-card group w-full rounded-2xl p-6 transition-all hover:border-primary/50"
      >
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
            <GraduationCap className="h-6 w-6 text-primary" />
          </div>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">
            {education.date}
          </span>
        </div>
        <h3 className="mb-1 text-xl font-semibold text-foreground">{education.title}</h3>
        <div className="mb-3 space-y-1">
          <p className="text-sm font-medium text-primary">{education.institution}</p>
          {education.college ? (
            <p className="text-sm text-muted-foreground">{education.college}</p>
          ) : null}
          {education.cgpa ? (
            <p className="text-sm text-muted-foreground">CGPA: {education.cgpa}</p>
          ) : null}
        </div>
      </motion.div>
    </div>
  )
}

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="education" ref={sectionRef} className="relative py-32 px-6">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-1/3 h-96 w-96 rounded-full bg-primary/10 blur-[128px]" />
        <div className="absolute bottom-1/3 right-0 h-96 w-96 rounded-full bg-accent/10 blur-[128px]" />
      </div>

      <div className="mx-auto max-w-5xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-wider text-primary">
            Academics
          </span>
          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">Education</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            My academic background and foundational learning journey.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 hidden h-full w-px bg-gradient-to-b from-primary via-accent to-primary md:left-1/2 md:block md:-translate-x-1/2" />

          {/* Mobile timeline line */}
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary via-accent to-primary md:hidden" />

          <div className="space-y-8 md:space-y-12">
            {educationItems.map((education, index) => (
              <div key={education.id} className="relative pl-12 md:pl-0">
                {/* Mobile dot */}
                <div className="absolute left-2 top-6 h-4 w-4 rounded-full border-4 border-background bg-primary md:hidden" />
                <TimelineItem education={education} index={index} isLeft={index % 2 === 0} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

