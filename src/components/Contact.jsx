import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { personalInfo, portfolioConfig } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const initialFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export function Contact({ onSocialPlaceholder }) {
  const [formData, setFormData] = useState(initialFormState)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const [copiedEmail, setCopiedEmail] = useState(false)

  const validate = () => {
    const nextErrors = {}
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.'
    if (!formData.message.trim()) {
      nextErrors.message = 'Please enter your message.'
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters long.'
    }
    return nextErrors
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' })
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    if (!portfolioConfig.contactFormEndpoint) {
      setStatus({
        type: 'info',
        message:
          'Form validation passed! To enable live email delivery, add your Formspree or Web3Forms endpoint to contactFormEndpoint in src/data/portfolioData.js.',
      })
      return
    }

    setStatus({ type: 'submitting', message: 'Sending your message...' })
    try {
      const response = await fetch(portfolioConfig.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Submission failed')
      }

      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      })
      setFormData(initialFormState)
    } catch {
      setStatus({
        type: 'error',
        message:
          'Could not send the message right now. Please try again or reach out via email directly.',
      })
    }
  }

  const handleLinkClick = (event, label, isPlaceholder) => {
    if (isPlaceholder) {
      event.preventDefault()
      onSocialPlaceholder(label)
    }
  }

  return (
    <section id="contact" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build"
          highlight="Something Great"
          subtitle="Have a software development role, project inquiry, or collaboration in mind? Reach out using the form or social links below."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-card glass-card-hover rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                      Email Address
                    </p>
                    <p className="mt-1 break-all text-sm font-semibold text-white">
                      {personalInfo.email}
                    </p>
                    {personalInfo.isEmailPlaceholder && (
                      <p className="mt-1 text-[11px] text-amber-300/90">
                        Placeholder — update in src/data/portfolioData.js
                      </p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-300 transition hover:border-sky-400/50 hover:text-white cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) =>
                handleLinkClick(e, 'LinkedIn', personalInfo.isLinkedinPlaceholder)
              }
              className="glass-card glass-card-hover flex items-start gap-3.5 rounded-2xl p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                <LinkedinIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                  LinkedIn
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Connect on LinkedIn
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {personalInfo.isLinkedinPlaceholder
                    ? 'Placeholder link — configure your profile URL'
                    : personalInfo.linkedin}
                </p>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) =>
                handleLinkClick(e, 'GitHub', personalInfo.isGithubPlaceholder)
              }
              className="glass-card glass-card-hover flex items-start gap-3.5 rounded-2xl p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                <GithubIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                  GitHub
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Explore Code & Repositories
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {personalInfo.isGithubPlaceholder
                    ? 'Placeholder link — configure your profile URL'
                    : personalInfo.github}
                </p>
              </div>
            </a>

            {/* Location Card */}
            <div className="glass-card flex items-start gap-3.5 rounded-2xl p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                  Location
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {personalInfo.location}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            noValidate
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-medium text-slate-200"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className={`w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 ${
                    errors.name ? 'border-rose-500/70' : 'border-slate-700/80'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-sm font-medium text-slate-200"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 ${
                    errors.email ? 'border-rose-500/70' : 'border-slate-700/80'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-sm font-medium text-slate-200"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Role opportunity, project inquiry, or hello"
                className={`w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 ${
                  errors.subject ? 'border-rose-500/70' : 'border-slate-700/80'
                }`}
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium text-slate-200"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me a bit about the opportunity or how I can help..."
                className={`w-full resize-none rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 ${
                  errors.message ? 'border-rose-500/70' : 'border-slate-700/80'
                }`}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
              )}
            </div>

            {status.type !== 'idle' && (
              <div
                className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                  status.type === 'success'
                    ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                    : status.type === 'error'
                      ? 'border-rose-500/35 bg-rose-500/10 text-rose-200'
                      : 'border-sky-500/35 bg-sky-500/10 text-sky-200'
                }`}
                role="status"
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-400" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sky-400" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-500">
                {portfolioConfig.contactFormEndpoint
                  ? 'Live form endpoint connected.'
                  : 'Configure Formspree/Web3Forms endpoint for live delivery.'}
              </p>
              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="gradient-btn inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white cursor-pointer disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
