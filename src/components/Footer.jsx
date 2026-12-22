import { ArrowUp } from 'lucide-react'
import { navLinks, personalInfo } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const currentYear = new Date().getFullYear()

export function Footer({ onSocialPlaceholder }) {
  const handleSocialClick = (event, label, isPlaceholder) => {
    if (isPlaceholder) {
      event.preventDefault()
      onSocialPlaceholder(label)
    }
  }

  return (
    <footer className="relative border-t border-slate-800/80 bg-[#040712]/90">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <a href="#home" className="font-display text-lg font-bold text-white">
              {personalInfo.name}
            </a>
            <p className="mt-1 text-xs text-slate-400">
              {personalInfo.roleLine}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-5 text-sm text-slate-400">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-sky-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) =>
                handleSocialClick(e, 'LinkedIn', personalInfo.isLinkedinPlaceholder)
              }
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-sky-400/50 hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) =>
                handleSocialClick(e, 'GitHub', personalInfo.isGithubPlaceholder)
              }
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-violet-400/50 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-sky-400/50 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800/60 pt-6 text-center text-xs text-slate-500">
          © {currentYear} {personalInfo.name}. Built with React, Tailwind CSS &amp; Framer Motion.
        </div>
      </div>
    </footer>
  )
}
