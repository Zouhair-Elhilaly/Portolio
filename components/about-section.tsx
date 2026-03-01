"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { Brain, Target, BookOpen } from "lucide-react"

const highlights = [
  {
    icon: Brain,
    title: "AI-Focused Mindset",
    description:
      "Deep curiosity for understanding how intelligent systems work, from mathematical foundations to real-world applications.",
  },
  {
    icon: Target,
    title: "First Principles Thinker",
    description:
      "I don't just memorize algorithms - I strive to understand the 'why' behind every concept, building knowledge from the ground up.",
  },
  {
    icon: BookOpen,
    title: "Continuous Learner",
    description:
      "Currently exploring the intersection of statistics, machine learning, and deep learning to build a strong foundation in Data Science.",
  },
]

export function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { threshold: 0.2 })

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div
          className={`transition-all duration-700 ${
            isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="mb-2 font-mono text-sm text-primary">01. About Me</p>
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            Building a Foundation in AI
          </h2>
          <div className="mt-1 h-1 w-16 rounded-full bg-primary" />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-5">
          {/* Text */}
          <div
            className={`lg:col-span-3 transition-all duration-700 delay-200 ${
              isInView
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <p className="text-pretty leading-relaxed text-muted-foreground">
              I{"'"}m Zouhair, a Data Science student specializing in Artificial
              Intelligence. My journey into AI began with a fascination for how
              machines can learn from data and make intelligent decisions.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              I believe in deep understanding over surface-level knowledge.
              Rather than rushing through tutorials, I focus on truly grasping
              the mathematical intuition behind algorithms - from linear algebra
              and probability theory to optimization and neural network
              architectures.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              My goal is to become a well-rounded AI practitioner who can bridge
              the gap between theoretical research and practical
              implementation, building systems that create real impact.
            </p>
          </div>

          {/* Quick stats */}
          <div
            className={`lg:col-span-2 flex flex-col gap-4 transition-all duration-700 delay-400 ${
              isInView
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            {highlights.map((item) => (
              <div
                key={item.title}
                className="group rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/30"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                    <item.icon size={18} />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
