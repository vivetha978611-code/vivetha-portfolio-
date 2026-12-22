import { motion } from 'framer-motion'
import { Briefcase, CheckCircle2, Clock } from 'lucide-react'
import { experience } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional"
          highlight="Journey"
          subtitle="Hands-on software development experience contributing across mobile apps, backend APIs, databases, and HRMS modules."
        />

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative pl-6 sm:pl-9"
        >
          {/* Timeline vertical line */}
          <div
            className="absolute top-3 bottom-3 left-2 w-px bg-gradient-to-b from-sky-400 via-violet-500 to-transparent sm:left-3"
            aria-hidden="true"
          />

          {/* Timeline node */}
          <div
            className="absolute top-7 left-[0.1rem] h-4 w-4 rounded-full border-2 border-sky-300 bg-[#050814] shadow-[0_0_16px_rgba(56,189,248,0.8)] sm:left-[0.35rem]"
            aria-hidden="true"
          />

          <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-600/25 text-sky-300 ring-1 ring-violet-500/30">
                  <Briefcase className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    {experience.position}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {experience.subtitle}
                  </p>
                </div>
              </div>

              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/12 px-4 py-1.5 font-mono text-xs font-semibold text-violet-200">
                <Clock className="h-3.5 w-3.5 text-sky-400" />
                {experience.duration}
              </span>
            </div>

            <div className="mt-6">
              <p className="mb-4 font-mono text-xs tracking-wider text-slate-400 uppercase">
                Key Responsibilities
              </p>
              <ul className="grid gap-3.5 sm:grid-cols-2">
                {experience.responsibilities.map((item, idx) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="flex items-start gap-3 rounded-xl border border-slate-800/70 bg-slate-900/45 p-3.5 text-sm leading-relaxed text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
