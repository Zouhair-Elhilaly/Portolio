"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"

const skillCategories = [
  {
    title: "Programming",
    skills: [
      { name: "Python", level: 80 },
      { name: "PHP", level: 65 },
      { name: "Git / GitHub", level: 60 },
    ],
  },
  {
    title: "Machine Learning",
    skills: [
      { name: "Scikit-learn", level: 70 },
      { name: "Supervised Learning", level: 72 },
      { name: "Unsupervised Learning", level: 70 },
      { name: "Self-supervised Learning", level: 55 },
      { name: "Model Evaluation", level: 60 },
    ],
  },
  {
    title: "Deep Learning",
    skills: [
      { name: "Neural Networks", level: 60 },
      { name: "TensorFlow / Keras", level: 50 },
      { name: "PyTorch", level: 45 },
      { name: "CNNs / RNNs", level: 45 },
    ],
  },
  {
    title: "Computer Vision",
    skills: [
      { name: "OpenCV", level: 65 },
      { name: "Object Detection", level: 60 },
      { name: "Object Tracking", level: 55 },
      { name: "Image Segmentation", level: 58 },
      { name: "Image Processing", level: 70 },
    ],
  },
  {
    title: "Math & Statistics",
    skills: [
      { name: "Linear Algebra", level: 70 },
      { name: "Probability & Stats", level: 68 },
      { name: "Calculus", level: 65 },
      { name: "Optimization", level: 55 },
    ],
  },
  {
    title: "Data Tools",
    skills: [
      { name: "Pandas", level: 78 },
      { name: "NumPy", level: 75 },
      { name: "Matplotlib / Seaborn", level: 70 },
      { name: "Jupyter Notebooks", level: 85 },
    ],
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Problem Solving", level: 70 },
      { name: "Self-Learning", level: 60 },
      { name: "Communication", level: 45 },
      { name: "Team Collaboration", level: 50 },
    ],
  },
]

function SkillBar({
  name,
  level,
  delay,
  animate,
}: {
  name: string
  level: number
  delay: number
  animate: boolean
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="font-mono text-xs text-muted-foreground">
          {level}%
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary transition-all duration-1000 ease-out"
          style={{
            width: animate ? `${level}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  )
}

function SkillCard({
  title,
  skills,
  index,
  animate,
}: {
  title: string
  skills: { name: string; level: number }[]
  index: number
  animate: boolean
}) {
  return (
    <div
      className="rounded-xl border border-border bg-card p-6 transition-all duration-700 ease-out"
      style={{
        opacity: animate ? 1 : 0,
        transform: animate ? "translateY(0)" : "translateY(24px)",
        transitionDelay: `${index * 100}ms`,
      }}
    >
      <h3 className="mb-4 text-lg font-semibold text-primary">{title}</h3>
      <div className="flex flex-col gap-3">
        {skills.map((skill, i) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            delay={index * 100 + i * 80}
            animate={animate}
          />
        ))}
      </div>
    </div>
  )
}

export function SkillsSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { threshold: 0.1 })

  return (
    <section id="skills" ref={ref} className="px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <div
          className="mb-12 text-center transition-all duration-700 ease-out"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? "translateY(0)" : "translateY(24px)",
          }}
        >
          <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">
            Skills & Expertise
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            A growing toolkit across data science, machine learning, and beyond.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={category.title}
              title={category.title}
              skills={category.skills}
              index={index}
              animate={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
