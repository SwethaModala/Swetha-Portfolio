"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ExternalLink, Github } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    id: 1,
    title: "AI Cinematic Brand Advertisement",
    description:
      "Created an AI-driven advertisement campaign for an international Instagram brand using cinematic AI-generated visuals, prompt engineering, motion graphics, typography, and AI-assisted editing workflows to produce engaging short-form social media content.",
    image: "/projects/nocast-campaign.jpg",
    tech: [
      "Generative AI Videos",
      "Prompt Engineering",
      "ChatGPT",
      "Gemini AI",
      "Google FLow",
      ],
    category: "Generative AI Videos",
    liveUrl: "https://drive.google.com/drive/folders/1Vz0awqObZhr8TyBVjqw3MLW_b6sYE0Rr?usp=sharing",
    githubUrl: "https://drive.google.com/drive/folders/1Vz0awqObZhr8TyBVjqw3MLW_b6sYE0Rr?usp=sharing",
    featured: true,
  },
  {
    id: 2,
    title: "AI Devotional Story Video",
    description:
      "Created a cinematic AI-generated devotional story video by generating visuals and scene transitions that emotionally matched the provided audio narration. Used prompt engineering, AI video generation, storytelling, and editing workflows to produce an immersive spiritual visual experience.",
    image: "/projects/devotional-story.jpg",
    tech: [
      "Generative AI",
      "AI Video Generation",
      "Prompt Engineering",
      "Storytelling",
      "Cinematic Editing",
      "Creative Direction"
    ],
    category: "Generative AI Videos",
    liveUrl: "https://drive.google.com/file/d/1WyjVi1gZjkzb_LapyBquEuwCKy7tlmKw/view?usp=sharing",
    githubUrl: "https://drive.google.com/file/d/1WyjVi1gZjkzb_LapyBquEuwCKy7tlmKw/view?usp=sharing",
    featured: true,
  },
  {
    id: 3,
    title: "AI Cinematic Story Generation",
    description:
      "Created a cinematic AI-generated story video with visually rich scenes, emotional storytelling, and smooth transitions using advanced prompt engineering and AI video generation workflows. Designed scenes to match narration, mood, and cinematic pacing for an immersive viewing experience.",
    image: "/projects/ai-story.jpg",
    tech: [
      "Generative AI",
      "AI Video Generation",
      "Prompt Engineering",
      "Storytelling",
      "Cinematic Editing",
      "Creative Direction"
    ],
    category: "Generative AI Videos",
    liveUrl: "https://drive.google.com/file/d/12FIexMa8rUmvXVtDyNek9gW-6SSPzPsE/view?usp=drivesdk",
    githubUrl: "https://drive.google.com/file/d/12FIexMa8rUmvXVtDyNek9gW-6SSPzPsE/view?usp=drivesdk",
    featured: true,
  },
  {
    id: 4,
    title: "AI-Voice-Assistant-for-Service-Booking",
    description:
      "Developed an intelligent chatbot using Python and NLP techniques to automate customer support with intent recognition and automated response generation.",
    image: "/projects/ai-chat.jpg",
    tech: ["Python", "NLP", "Intent Recognition"],
    category: "AI/ML",
    liveUrl: "https://github.com/SwethaModala/AI-Voice-Assistant-for-Service-Booking",
    githubUrl: "https://github.com/SwethaModala/AI-Voice-Assistant-for-Service-Booking",
    featured: true,
  },
  {
    id: 5,
    title: "Disease Risk Prediction Using GNN",
    description:
      "Implemented and compared XGBoost, ANN, and Graph Neural Network models for disease risk prediction; performed preprocessing and evaluation.",
    image: "/projects/gnn.jpg",
    tech: ["GNN", "XGBoost", "ANN"],
    category: "AI/ML",
    liveUrl: "https://github.com/SwethaModala/Disease-risk-prediction-based-on-daily-routine-using-GNN",
    githubUrl: "https://github.com/SwethaModala/Disease-risk-prediction-based-on-daily-routine-using-GNN",
    featured: true,
  },
  {
    id: 6,
    title: "Real-time Voice Translator",
    description:
      "Built a real-time multilingual voice translation system using Google Translate API, SpeechRecognition, and gTTS for STT and TTS processing.",
    image: "/projects/voice-translator.jpg",
    tech: ["Google Translate API", "SpeechRecognition", "gTTS"],
    category: "AI/ML",
    liveUrl: "https://github.com/SwethaModala/Real-Time-Voice-Translator",
    githubUrl: "https://github.com/SwethaModala/Real-Time-Voice-Translator",
    featured: true,
  },
  {
    id: 8,
    title: "CRYPTIC CANVAS",
    description:
      "Developed an image steganography application using JavaScript and pixel-level image processing to hide and extract secret messages using the Least Significant Bit (LSB) technique. Implemented binary encoding/decoding, bitwise operations, and hidden-data validation for secure message embedding.",
    image: "/projects/cryptic-canvas.jpg",
    tech: ["HTML", "CSS", "JavaScript", "Python", "Image Processing", "LSB Steganography", "Bit Manipulation"],
    category: "Full Stack",
    liveUrl: "https://cryptic-canvas.vercel.app/",
    githubUrl: "https://github.com/SwethaModala/CRYPTIC-CANVAS",
    featured: true,
  },
  {
    id: 7,
    title: "AI-Based Study Planner",
    description:
      "Developed an AI-powered study planner application using Python that helps students create personalized study schedules, summarize lengthy text content, generate interactive quizzes, and track learning progress. Integrated a chatbot assistant to guide users through features and improve the overall learning experience.",
    image: "/projects/ai-study-planner.jpg",
    tech: ["Python", "Tkinter", "NLP", "Data Structures & Algorithms", "Quiz System"],
    category: "AI/ML",
    liveUrl: "https://github.com/SwethaModala/AI-Based-Study-Planner",
    githubUrl: "https://github.com/SwethaModala/AI-Based-Study-Planner",
    featured: true,
  },
]

const categories = ["All", "AI/ML", "Full Stack", "Generative AI Videos"]

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group glass-card overflow-hidden rounded-2xl ${
        project.featured ? "md:col-span-2 lg:col-span-1" : ""
      }`}
    >
      {/* Image placeholder */}
      <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-primary/20 via-secondary to-accent/20">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl font-bold text-primary/30">{project.title[0]}</span>
        </div>
        {/* Overlay on hover */}
        <div className="absolute inset-0 flex items-center justify-center gap-4 bg-background/80 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
          <Link
            href={project.liveUrl}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-110"
            aria-label={`View ${project.title} live demo`}
          >
            <ExternalLink className="h-5 w-5" />
          </Link>
          <Link
            href={project.githubUrl}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-foreground transition-transform hover:scale-110"
            aria-label={`View ${project.title} source code`}
          >
            <Github className="h-5 w-5" />
          </Link>
        </div>
        {/* Featured badge */}
        {project.featured && (
          <div className="absolute left-4 top-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-primary">
            {project.category}
          </span>
        </div>
        <h3 className="mb-2 text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
          {project.title}
        </h3>
        <p className="mb-4 text-sm text-muted-foreground">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border bg-secondary/50 px-2 py-1 text-xs text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All")
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  return (
    <section
      id="projects"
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
            My Work
          </span>
          <h2 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">
            <span className="text-balance">Featured </span>
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            A selection of my recent work showcasing my expertise in AI development, 
            full-stack applications, and creative solutions.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12 flex flex-wrap justify-center gap-4"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`rounded-full px-6 py-3 text-sm font-medium transition-all ${
                activeFilter === category
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "glass-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
