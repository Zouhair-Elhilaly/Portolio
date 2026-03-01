"use client"

import { useRef, useState } from "react"
import { useInView } from "@/hooks/use-in-view"
import { ExternalLink, Github, ChevronRight } from "lucide-react"

const projects = [
  {
    title: "AI-Powered Breast Cancer Detection & Classification",
    description:
      "Developed a machine learning model using Logistic Regression to classify breast tumors as malignant or benign. The project includes data preprocessing, feature analysis, model training, and performance evaluation using accuracy and confusion matrix.",
    impact: "Processed 568 reviews with 97% accuracy",
    tags: ["Python", "Logistic Regression", "Scikit-learn", "Pandas"],
    category: "Machine Learning",
    github: "https://github.com/Zouhair-Elhilaly/AI-project-Classification-breast-cancer",
    demo: null
  },
  {
    title: "LoRA-Based Fine-Tuning of Vision Transformer for Plant Classification",
    description:
      "Fine-tuned a pre-trained Vision Transformer (ViT-Tiny Patch16-224) model from Hugging Face by adapting the classification head to match the number of plant disease classes in the dataset.",
    impact: "Achieved effective classification",
    tags: ["Vision Transformer", "LoRA", "Transfer Learning"],
    category: "Computer Vision",
    github: "https://github.com/Zouhair-Elhilaly/Fine-tuning-a-Vision-Transformer-model-using-LoRA-on-the-PlantVillage-dataset",
    demo: null
  },
  {
    title: "Predicting Ames Housing Prices with Linear, Lasso & Ridge Regression",
    description:
      "Performed a complete regression analysis on the Ames Housing dataset to predict house sale prices. The workflow included data exploration, handling missing values and outliers, preprocessing, training Linear, Lasso, and Ridge Regression models, and interpreting their performance.",
    impact:
      "Built accurate predictive models for house prices, gaining hands-on experience in regression analysis, feature engineering, and model comparison.",
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Linear Regression", "Lasso Regression", "Ridge Regression", "Data Preprocessing", "Feature Engineering"],
    category: "Machine Learning",
    github: "https://github.com/Zouhair-Elhilaly/House-Prices",
    demo: null
  },
  {
    title: "GestionFacile - Système de Gestion des Demandes",
    description:
      "GestionFacile is a web application developed during an internship at EST Safi to digitalize and optimize employee request management at the Conseil Provincial de Youssoufia. The platform centralizes requests, accelerates administrative processing, ensures data security, and provides an intuitive responsive interface.",
    impact:
      "Streamlined administrative workflows and improved request tracking efficiency for employees and administrators, enhancing overall productivity.",
    tags: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "Responsive Design", "Web Development", "Git/GitHub"],
    category: "Web Development",
    github: "https://github.com/Zouhair-Elhilaly/GestionFacile",
    demo: null
  }
]

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))]

export function ProjectsSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { threshold: 0.1 })
  const [activeFilter, setActiveFilter] = useState("All")

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  return (
    <section id="projects" ref={ref} className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div
          className={`transition-all duration-700 ${isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
        >
          <p className="mb-2 font-mono text-sm text-primary">03. Projects</p>
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-4xl">
            Featured Work
          </h2>
          <div className="mt-1 h-1 w-16 rounded-full bg-primary" />
        </div>

        {/* Category filter */}
        <div
          className={`mt-8 flex flex-wrap gap-2 transition-all duration-700 delay-200 ${isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${activeFilter === cat
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-secondary/50 text-muted-foreground hover:text-foreground"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <div
              key={project.title}
              className={`group flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-500 hover:border-primary/40 hover:-translate-y-1 ${isInView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
                }`}
              style={{ transitionDelay: `${index * 100 + 300}ms` }}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {project.category}
                </span>

                {/* GitHub & Demo buttons */}
                <div className="flex items-center gap-2 text-muted-foreground">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-primary"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <Github size={16} />
                    </a>
                  ) : (
                    <Github size={16} className="opacity-30 cursor-not-allowed" />
                  )}

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-primary"
                      aria-label={`View ${project.title} demo`}
                    >
                      <ExternalLink size={16} />
                    </a>
                  ) : (
                    <ExternalLink size={16} className="opacity-30 cursor-not-allowed" />
                  )}
                </div>
              </div>

              <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                {project.title}
              </h3>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary">
                <ChevronRight size={14} />
                {project.impact}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
