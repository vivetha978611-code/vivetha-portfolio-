import { motion } from 'framer-motion'
import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import { education } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          highlight="Background"
          subtitle="Undergraduate foundation in Artificial Intelligence and Data Science supporting software engineering and problem-solving."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="glass-card glass-card-hover relative overflow-hidden rounded-2xl p-6 sm:p-8"
        >
          <div className="pointer-events-none absolute -top-14 -right-14 h-44 w-44 rounded-full bg-violet-500/15 blur-3xl" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-600/25 text-sky-300 ring-1 ring-sky-400/30">
                <GraduationCap className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  {education.degree}
                </h3>
                <div className="mt-2.5 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-sky-400" />
                    {education.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-violet-400" />
                    Graduation Year: {education.graduationYear}
                  </span>
                </div>
              </div>
            </div>

            <span className="inline-flex w-fit items-center rounded-full border border-sky-400/30 bg-sky-500/12 px-4 py-1.5 font-mono text-xs font-semibold text-sky-200">
              Class of {education.graduationYear}
            </span>
          </div>

          <div className="relative mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-5">
            {education.focusAreas.map((area) => (
              <span
                key={area}
                className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300"
              >
                {area}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
