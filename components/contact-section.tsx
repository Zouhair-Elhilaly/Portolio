"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { Mail, Github, Linkedin, Send } from "lucide-react"

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/Zouhair-Elhilaly",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/zouhair-elhilaly-bb9b8b343/",
    icon: Linkedin,
  },
  {
    name: "Email",
    href: "mailto:zouhairelhilaly00@gmail.com",
    icon: Mail,
  },
]

export function ContactSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { threshold: 0.2 })

  return (
    <section id="contact" ref={ref} className="relative py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <div
          className={`transition-all duration-700 ${isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
        >
          <p className="mb-2 font-mono text-sm text-primary">05. Contact</p>
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            Let{"'"}s Connect
          </h2>
          <div className="mx-auto mt-1 h-1 w-16 rounded-full bg-primary" />
        </div>

        <p
          className={`mx-auto mt-6 max-w-lg text-pretty leading-relaxed text-muted-foreground transition-all duration-700 delay-200 ${isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
        >
          I{"'"}m always open to discussing Data Science, AI projects, research
          opportunities, or potential collaborations. Whether you have a
          question or just want to say hi, feel free to reach out.
        </p>

        <a
          href="mailto:zouhair@email.com"
          className={`mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition-all duration-700 delay-300 hover:brightness-110 ${isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
        >
          <Send size={16} />
          Say Hello
        </a>

        <div
          className={`mt-12 flex items-center justify-center gap-6 transition-all duration-700 delay-400 ${isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
        >
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary"
              aria-label={`Visit ${social.name}`}
            >
              <social.icon size={20} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
