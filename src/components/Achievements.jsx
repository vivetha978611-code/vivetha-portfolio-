import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Award,
  ExternalLink,
  FileDown,
  HeartHandshake,
  ShieldCheck,
  Users,
  ZoomIn,
} from 'lucide-react'
import { achievements, certifications, leadershipRoles } from '../data/portfolioData'
import { Modal } from './Modal'
import { SectionHeading } from './SectionHeading'

const roleIcons = {
  Users,
  HeartHandshake,
}

export function Achievements() {
  const [previewItem, setPreviewItem] = useState(null)

  return (
    <section id="achievements" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Milestones"
          title="Achievements &"
          highlight="Certifications"
          subtitle="Academic honors, sports achievements, leadership roles, community service, and verified cloud credentials."
        />

        {/* Featured Achievements Showcase (horizontal cards) */}
        <div className="mb-16 flex flex-col gap-7">
          {achievements.map((item, index) => {
            const reverseOnDesktop = index % 2 === 1
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="glass-card glass-card-hover rounded-2xl p-5 sm:p-7"
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Image / Certificate Frame */}
                  <div
                    className={`lg:col-span-5 ${
                      reverseOnDesktop ? 'lg:order-2' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-950/75 text-left transition hover:border-sky-400/50 cursor-pointer"
                      aria-label={`Preview ${item.title}`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full bg-slate-950 object-contain p-1.5 transition duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-[#050814]/80 text-white backdrop-blur-md transition group-hover:scale-105">
                        <ZoomIn className="h-4 w-4 text-sky-300" />
                      </span>
                    </button>
                  </div>

                  {/* Details */}
                  <div
                    className={`lg:col-span-7 ${
                      reverseOnDesktop ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="mb-3 flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/12 px-3 py-1 text-xs font-medium text-violet-200">
                        <Award className="h-3.5 w-3.5 text-sky-400" />
                        {item.type}
                      </span>
                      <span className="rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 font-mono text-[11px] text-slate-400">
                        {item.date}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-sky-300">
                      {item.issuer}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setPreviewItem(item)}
                        className="gradient-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
                      >
                        <ZoomIn className="h-4 w-4" />
                        View Certificate
                      </button>
                      {item.pdfUrl && (
                        <a
                          href={item.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-card glass-card-hover inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200"
                        >
                          <FileDown className="h-4 w-4 text-sky-400" />
                          Open PDF
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Leadership & Campus Activities (Class Representative & NSS) */}
        <div className="mb-16">
          <div className="mb-6 flex items-center gap-2.5">
            <Users className="h-5 w-5 text-violet-400" />
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Leadership &amp; Campus Activities
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {leadershipRoles.map((role, idx) => {
              const Icon = roleIcons[role.icon] || Users
              return (
                <motion.article
                  key={role.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7"
                >
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/30 bg-gradient-to-br from-blue-500/15 to-violet-600/25 text-sky-300">
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    <span className="rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 font-mono text-[11px] font-medium text-sky-200">
                      {role.badge}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-white">{role.title}</h4>
                  <p className="mt-1 text-xs font-medium text-violet-300 sm:text-sm">
                    {role.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {role.description}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </div>

        {/* Verified Certifications */}
        <div>
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-sky-400" />
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Certifications
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-400">
              Click certificate to zoom
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
            {certifications.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.48, delay: idx * 0.08 }}
                className="glass-card glass-card-hover rounded-2xl p-5 sm:p-7 lg:col-span-12"
              >
                <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <button
                      type="button"
                      onClick={() => setPreviewItem(cert)}
                      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-950/75 text-left transition hover:border-sky-400/50 cursor-pointer"
                      aria-label={`Preview ${cert.title}`}
                    >
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="h-full w-full bg-[#0d1522] object-contain p-1 transition duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-[#050814]/80 text-white backdrop-blur-md">
                        <ZoomIn className="h-4 w-4 text-sky-300" />
                      </span>
                    </button>
                  </div>

                  <div className="lg:col-span-7">
                    <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Verified Digital Badge
                    </span>
                    <h4 className="text-2xl font-bold text-white sm:text-3xl">
                      {cert.title}
                    </h4>
                    <p className="mt-2 text-sm font-medium text-sky-300">
                      {cert.issuer}
                    </p>
                    <p className="mt-1 font-mono text-xs text-slate-400">
                      Issued on {cert.date}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="gradient-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
                        >
                          Verify on Credly
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      {cert.pdfUrl && (
                        <a
                          href={cert.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-card glass-card-hover inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200"
                        >
                          <FileDown className="h-4 w-4 text-sky-400" />
                          Open PDF
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Preview Lightbox Modal */}
      <Modal
        isOpen={Boolean(previewItem)}
        onClose={() => setPreviewItem(null)}
        title={previewItem?.title || 'Preview'}
        maxWidth="max-w-3xl"
      >
        {previewItem && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/90">
              <img
                src={previewItem.image}
                alt={previewItem.title}
                className="max-h-[68vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-sky-300">
                  {previewItem.issuer}
                </p>
                <p className="font-mono text-xs text-slate-400">
                  {previewItem.date}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {previewItem.pdfUrl && (
                  <a
                    href={previewItem.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card glass-card-hover inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-slate-200"
                  >
                    <FileDown className="h-4 w-4 text-sky-400" />
                    Open PDF
                  </a>
                )}
                {previewItem.credentialUrl && (
                  <a
                    href={previewItem.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gradient-btn inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white"
                  >
                    Verify on Credly
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
