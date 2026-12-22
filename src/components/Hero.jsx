import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Code2,
  FileDown,
  MapPin,
  Sparkles,
  User,
} from 'lucide-react'
import { heroHighlights, personalInfo, portfolioConfig } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

function useTypingEffect(words, typeSpeed = 75, deleteSpeed = 42, pauseMs = 1500) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex % words.length]
    let timer

    if (!isDeleting && text === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), pauseMs)
    } else if (isDeleting && text === '') {
      timer = setTimeout(() => {
        setIsDeleting(false)
        setWordIndex((prev) => (prev + 1) % words.length)
      }, 280)
    } else {
      timer = setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? currentWord.slice(0, Math.max(0, prev.length - 1))
              : currentWord.slice(0, prev.length + 1)
          )
        },
        isDeleting ? deleteSpeed : typeSpeed
      )
    }

    return () => clearTimeout(timer)
  }, [text, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, pauseMs])

  return text
}

export function Hero({ onResumeClick, onSocialPlaceholder }) {
  const typedRole = useTypingEffect(personalInfo.typingRoles)

  const handleSocialClick = (event, type, url, isPlaceholder) => {
    if (isPlaceholder) {
      event.preventDefault()
      onSocialPlaceholder(type)
      return
    }
    if (!url) event.preventDefault()
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center pt-28 pb-16 sm:pt-32 lg:pt-36"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-4 py-1.5 text-xs font-medium text-sky-300 sm:text-sm"
            >
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              <span>{personalInfo.location}</span>
              <span className="h-1 w-1 rounded-full bg-violet-400" />
              <span className="text-violet-300">Open to Opportunities</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]"
            >
              Hi, I&apos;m{' '}
              <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-4 text-lg font-semibold text-slate-200 sm:text-xl lg:text-2xl"
            >
              {personalInfo.title}
            </motion.p>

            {/* Animated Typing Line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-3 flex min-h-[2rem] items-center gap-2 font-mono text-sm text-sky-300 sm:text-base"
              aria-live="polite"
            >
              <Code2 className="h-4 w-4 shrink-0 text-violet-400" />
              <span>&gt; {typedRole}</span>
              <span className="animate-cursor inline-block h-4.5 w-0.5 bg-sky-400" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              {personalInfo.intro}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onResumeClick}
                className="gradient-btn inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold text-white cursor-pointer sm:text-base"
              >
                <FileDown className="h-4.5 w-4.5" />
                Download Resume
              </button>

              <a
                href="#projects"
                className="glass-card glass-card-hover inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold text-slate-100 sm:text-base"
              >
                View My Projects
                <ArrowRight className="h-4.5 w-4.5 text-sky-400" />
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.48 }}
              className="mt-7 flex items-center gap-3"
            >
              <span className="text-xs font-medium tracking-wider text-slate-500 uppercase">
                Connect
              </span>
              <div className="h-px w-8 bg-slate-700/80" />
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) =>
                  handleSocialClick(
                    e,
                    'LinkedIn',
                    personalInfo.linkedin,
                    personalInfo.isLinkedinPlaceholder
                  )
                }
                aria-label="LinkedIn profile"
                className="glass-card inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-300"
              >
                <LinkedinIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) =>
                  handleSocialClick(
                    e,
                    'GitHub',
                    personalInfo.github,
                    personalInfo.isGithubPlaceholder
                  )
                }
                aria-label="GitHub profile"
                className="glass-card inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition hover:-translate-y-0.5 hover:border-violet-400/50 hover:text-violet-300"
              >
                <GithubIcon className="h-4.5 w-4.5" />
              </a>
            </motion.div>
          </div>

          {/* Right Editorial Profile Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[330px]">
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-sky-400/35 via-indigo-500/20 to-slate-800/40" />

              <div className="relative overflow-hidden rounded-2xl bg-[#090f20] p-3 shadow-2xl shadow-black/50">
                {portfolioConfig.profileImage ? (
                  <>
                    <div className="aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-slate-800/80 bg-slate-950">
                      <img
                        src={portfolioConfig.profileImage}
                        alt={`${personalInfo.name} - Software Developer`}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between px-1 pb-0.5">
                      <div>
                        <p className="font-display text-sm font-bold text-white">
                          {personalInfo.name}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          Python &amp; Flutter Developer
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Available
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="flex aspect-[4/4.3] w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/80 bg-slate-900/70 px-6 text-center">
                    <div className="relative mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-slate-800/80 ring-1 ring-sky-400/30">
                      <User className="h-12 w-12 text-sky-300/85" />
                      <span className="absolute -right-1 -bottom-1 flex h-7 w-7 items-center justify-center rounded-full border border-violet-400/40 bg-[#0b1224] text-violet-300">
                        <Sparkles className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="font-display text-base font-bold text-white">
                      {personalInfo.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">Software Developer</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlights strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.52 }}
          className="mt-16 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4 lg:mt-20"
        >
          {heroHighlights.map((item) => (
            <div
              key={item.label}
              className="glass-card glass-card-hover rounded-2xl px-4 py-4 text-center sm:px-5"
            >
              <p className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                {item.label}
              </p>
              <p className="mt-1.5 font-display text-base font-bold text-white sm:text-lg">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
