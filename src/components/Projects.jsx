import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react'
import { projects } from '../data/portfolioData'
import { Modal } from './Modal'
import { ProjectVisual } from './ProjectVisual'
import { SectionHeading } from './SectionHeading'

const filterOptions = ['All', 'Mobile', 'AI / Mobile', 'Web', 'Web & API']

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  return (
    <section id="projects" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Featured"
          highlight="Work"
          subtitle="Real-world mobile, web, AI-powered, and banking onboarding applications built with clean architecture and practical workflows."
        />

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-2.5">
          {filterOptions.map((category) => {
            const isActive = activeFilter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={`relative rounded-xl px-4 py-2 text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'border border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterActive"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-blue-600/80 to-violet-600/80 shadow-lg shadow-violet-900/40"
                  />
                )}
                {category}
              </button>
            )
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-7 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Visual Header */}
              <div className="relative h-56 w-full overflow-hidden border-b border-slate-800/80 sm:h-60">
                <ProjectVisual project={project} />
                <div className="pointer-events-none absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="rounded-lg border border-white/15 bg-[#050814]/80 px-2.5 py-1 font-mono text-xs font-semibold text-sky-300 backdrop-blur-md">
                    {project.number}
                  </span>
                  <span className="rounded-lg border border-violet-400/25 bg-[#050814]/80 px-2.5 py-1 text-xs font-medium text-violet-200 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-white transition group-hover:text-sky-300">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {project.shortDescription}
                </p>

                {/* Features Preview */}
                <div className="mt-4">
                  <p className="mb-2 font-mono text-[11px] tracking-wider text-slate-500 uppercase">
                    Key Features
                  </p>
                  <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {project.features.slice(0, 4).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-xs text-slate-300"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                        <span className="truncate">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  {project.features.length > 4 && (
                    <p className="mt-1.5 text-[11px] text-slate-500">
                      +{project.features.length - 4} more features
                    </p>
                  )}
                </div>

                {/* Tech Badges */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-700/70 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View Button */}
                <div className="mt-6 pt-4 border-t border-slate-800/70">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-violet-500/35 bg-violet-500/12 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-sky-400/55 hover:bg-gradient-to-r hover:from-blue-600/85 hover:to-violet-600/85 cursor-pointer"
                  >
                    View Project
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || 'Project Details'}
      >
        {selectedProject && (
          <div className="space-y-6">
            <div className="h-52 overflow-hidden rounded-xl border border-slate-800 sm:h-60">
              <ProjectVisual project={selectedProject} />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/12 px-3 py-1 text-xs font-medium text-violet-200">
                <Layers className="h-3.5 w-3.5 text-sky-400" />
                {selectedProject.category}
              </span>
              <span className="rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1 font-mono text-[11px] text-slate-400">
                Private / Internal Project
              </span>
            </div>

            <div>
              <h4 className="mb-2 text-sm font-semibold tracking-wider text-slate-300 uppercase">
                Overview
              </h4>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedProject.fullDescription}
              </p>
            </div>

            <div>
              <h4 className="mb-3 text-sm font-semibold tracking-wider text-slate-300 uppercase">
                Features Included
              </h4>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {selectedProject.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-800/80 bg-slate-900/60 px-3.5 py-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-sm font-semibold tracking-wider text-slate-300 uppercase">
                Technical Highlights
              </h4>
              <ul className="space-y-2">
                {selectedProject.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-slate-400"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-2.5 text-sm font-semibold tracking-wider text-slate-300 uppercase">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-sky-400/25 bg-sky-500/10 px-3 py-1.5 font-mono text-xs font-medium text-sky-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
