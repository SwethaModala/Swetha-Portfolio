"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Award, ExternalLink } from "lucide-react"
import Image from "next/image"

import profilePhoto from "../Photo.jpeg"

type Certificate = {
  title: string
  issuer: string
  link?: string
}

const certificates: Certificate[] = [
  {
    title: "Generative AI Certification",
    issuer: "GUVI",
    link: "https://drive.google.com/file/d/15uo0TWnZkTm8_XeOYDQikKcEbacrx2h1/view?usp=drive_link",
  },
  {
    title: "Generative AI Tools",
    issuer: "NXTWAVE",
    link: "https://drive.google.com/file/d/1TCofb-Ifb8Oq7_Yi_aiRbwLBXCasOMf_/view?usp=sharing",
  },
  {
    title: "Introduction to Gemini for Google Workspace",
    issuer: "Simplilearn",
    link: "https://drive.google.com/file/d/1ely65aUmL1dkOic_x3mZ5S73LrWnPzec/view?usp=sharing",
  },
  {
    title: "Python",
    issuer: "GUVI",
    link: "https://drive.google.com/file/d/1t8K_rf1nZVcmZtVBcWKFiyUoU6FucN5o/view?usp=sharing",
  },
]

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 px-6"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-wider text-primary">
            About Me
          </span>
          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
            <span className="text-balance">Aspiring AI Engineer & </span>
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Computer Science Graduate
            </span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left column - About text and image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Profile image placeholder */}
            <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl lg:mx-0">
              <div className="glass-card h-full w-full p-1">
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-gradient-to-br from-primary/20 via-accent/10 to-primary/20">
                  <Image
                    src={profilePhoto}
                    alt="Swetha profile photo"
                    fill
                    sizes="(max-width: 1024px) 320px, 448px"
                    priority
                    className="object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-white/10" />
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-xl bg-primary/20 blur-2xl" />
              <div className="absolute -left-4 -top-4 h-24 w-24 rounded-xl bg-accent/20 blur-2xl" />
            </div>
          </motion.div>

          {/* Right column - Stats and highlights */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="mb-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Certificates</h3>
                    <p className="text-sm text-muted-foreground">Selected certifications and credentials</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {certificates.map((cert, index) => {
                  const key = `${cert.title}-${index}`
                  const Card = (
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-medium text-foreground">{cert.title}</div>
                        <div className="text-sm text-muted-foreground">{cert.issuer}</div>
                      </div>
                      {cert.link ? (
                        <div className="shrink-0 rounded-full bg-secondary p-2 text-primary">
                          <ExternalLink className="h-4 w-4" />
                        </div>
                      ) : null}
                    </div>
                  )

                  const baseProps = {
                    initial: { opacity: 0, x: 20 },
                    animate: isInView ? { opacity: 1, x: 0 } : {},
                    transition: { duration: 0.4, delay: 0.5 + index * 0.08 },
                    className:
                      "block rounded-xl border border-border bg-secondary/30 p-4 transition-all hover:border-primary/50 hover:bg-primary/10",
                  } as const

                  return cert.link ? (
                    <motion.a key={key} {...baseProps} href={cert.link} target="_blank" rel="noopener noreferrer">
                      {Card}
                    </motion.a>
                  ) : (
                    <motion.div key={key} {...baseProps}>
                      {Card}
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 space-y-4 text-muted-foreground"
        >
          <p className="text-lg leading-relaxed">
            I am an aspiring AI Engineer and Generative AI Creator passionate about building intelligent digital
            experiences through Artificial Intelligence, Machine Learning, and creative technology.
          </p>
          <p className="text-lg leading-relaxed">
            My work focuses on AI-powered video and image generation, cinematic visual storytelling, Natural Language
            Processing, and real-time intelligent applications. I enjoy transforming innovative ideas into impactful
            solutions that combine creativity, technology, and modern AI systems.
          </p>
          <p className="text-lg leading-relaxed">
            Skilled in Python, Machine Learning, NLP, Generative AI, and modern web technologies, I continuously
            explore emerging AI tools and techniques to create futuristic and immersive user experiences.
          </p>
          <p className="text-lg leading-relaxed">
            I am driven by curiosity, innovation, and the vision of shaping the future with Artificial Intelligence.
          </p>
          <p className="text-lg leading-relaxed">
            Passionate about building intelligent solutions to solve real-world problems, with hands-on virtual
            internship experience and practical project work across NLP, GNNs, and speech processing.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
