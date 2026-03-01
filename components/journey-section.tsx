"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { GraduationCap, Code, Lightbulb, Rocket, Star } from "lucide-react"

const milestones = [
  {
    year: "2024",
    title: "Baccalaureate in Physical Sciences",
    description:
      "Completed high school with a strong foundation in physics and mathematics, preparing for higher studies in computer engineering.",
    icon: GraduationCap,
    status: "completed" as const,
  },
  {
    year: "2024/2025",
    title: "1st Year – Computer Engineering (EST Safi)",
    description:
      "Introduced to core computer science concepts: MERISE modeling, Web development (HTML, CSS, JS), SQL databases, Operating Systems, Computer Networks, Algorithms, and Assembly programming.",
    icon: Code,
    status: "completed" as const,
  },
  {
    year: "2025/2026",
    title: "2nd Year – Artificial Intelligence Specialization (EST Safi)",
    description:
      "Focusing on AI topics: Machine Learning, Deep Learning, Object-Oriented Programming with Java, UML, Agile Project Management, and Numerical Analysis. Continuing to build portfolio projects and enhance practical skills.",
    icon: Lightbulb,
    status: "current" as const,
  },
  {
    year: "2026",
    title: "Professional Goal",
    description:
      "Aim to master end-to-end AI workflows, contribute to projects, and prepare for internships or roles in AI, Data Science, or related fields.",
    icon: Rocket,
    status: "upcoming" as const,
  },
]

export function JourneySection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { threshold: 0.1 })

  return (
    <section id="journey" ref={ref} className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div
          className={`transition-all duration-700 ${isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
        >
          <p className="mb-2 font-mono text-sm text-primary">04. Journey</p>
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            Learning Timeline
          </h2>
          <div className="mt-1 h-1 w-16 rounded-full bg-primary" />
        </div>

        <div className="relative mt-12">
          <div
            className="absolute left-6 top-0 h-full w-px bg-border md:left-1/2 md:-translate-x-px"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-12">
            {milestones.map((milestone, index) => {
              const isLeft = index % 2 === 0
              return (
                <div
                  key={milestone.title}
                  className={`relative flex items-start transition-all duration-700 ${isInView
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                    }`}
                  style={{ transitionDelay: `${index * 150 + 200}ms` }}
                >
                  {/* Mobile layout */}
                  <div className="flex gap-6 md:hidden">
                    <div className="relative z-10 flex-shrink-0">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full border-2 ${milestone.status === "current"
                            ? "border-primary bg-primary/20 text-primary"
                            : milestone.status === "completed"
                              ? "border-primary/50 bg-card text-primary"
                              : "border-border bg-card text-muted-foreground"
                          }`}
                      >
                        <milestone.icon size={20} />
                      </div>
                      {milestone.status === "current" && (
                        <span className="absolute -right-1 -top-1 flex h-4 w-4">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                          <span className="relative inline-flex h-4 w-4 rounded-full bg-primary" />
                        </span>
                      )}
                    </div>
                    <div className="flex-1 rounded-xl border border-border bg-card p-5">
                      <span className="font-mono text-xs text-primary">
                        {milestone.year}
                      </span>
                      <h3 className="mt-1 text-base font-semibold text-foreground">
                        {milestone.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden w-full items-center md:flex">
                    <div
                      className={`w-1/2 ${isLeft ? "pr-12 text-right" : "order-2 pl-12"}`}
                    >
                      <div className="rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30">
                        <span className="font-mono text-xs text-primary">
                          {milestone.year}
                        </span>
                        <h3 className="mt-1 text-lg font-semibold text-foreground">
                          {milestone.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {milestone.description}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`absolute left-1/2 z-10 -translate-x-1/2`}
                    >
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full border-2 ${milestone.status === "current"
                            ? "border-primary bg-primary/20 text-primary"
                            : milestone.status === "completed"
                              ? "border-primary/50 bg-card text-primary"
                              : "border-border bg-card text-muted-foreground"
                          }`}
                      >
                        <milestone.icon size={20} />
                      </div>
                      {milestone.status === "current" && (
                        <span className="absolute -right-1 -top-1 flex h-4 w-4">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                          <span className="relative inline-flex h-4 w-4 rounded-full bg-primary" />
                        </span>
                      )}
                    </div>

                    <div className={`w-1/2 ${isLeft ? "order-2" : ""}`} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}