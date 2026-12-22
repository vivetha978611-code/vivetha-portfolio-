import { motion } from 'framer-motion'
import { Eye, FileDown, FileText } from 'lucide-react'
import { personalInfo, portfolioConfig } from '../data/portfolioData'

export function ResumeSection({ onDownloadResume, onViewResume }) {
  return (
    <section id="resume" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="glass-card relative overflow-hidden rounded-2xl border border-indigo-400/25 p-8 sm:p-11"
        >
          {/* Decorative glow */}
          <div className="pointer-events-none absolute -top-20 -left-20 h-56 w-56 rounded-full bg-blue-600/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 -bottom-20 h-56 w-56 rounded-full bg-violet-600/20 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
            <div className="max-w-xl">
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 font-mono text-xs font-medium text-sky-300 uppercase">
                <FileText className="h-3.5 w-3.5" />
                Resume
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to Review My{' '}
                <span className="gradient-text">Profile?</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                View or download the latest resume for {personalInfo.name} covering Python,
                Flutter, REST APIs, MySQL, and full-stack project experience.
              </p>
              <p className="mt-3 font-mono text-[11px] text-slate-500">
                Configured file path: <span className="text-slate-300">{portfolioConfig.resumeUrl}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5 md:shrink-0">
              <button
                type="button"
                onClick={onDownloadResume}
                className="gradient-btn inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white cursor-pointer"
              >
                <FileDown className="h-4.5 w-4.5" />
                Download Resume
              </button>
              <button
                type="button"
                onClick={onViewResume}
                className="glass-card glass-card-hover inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-slate-100 cursor-pointer"
              >
                <Eye className="h-4.5 w-4.5 text-sky-400" />
                View Resume
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
