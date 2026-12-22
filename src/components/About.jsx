import { motion } from 'framer-motion'
import { aboutCards } from '../data/portfolioData'
import { DynamicIcon } from './IconMap'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Building Practical"
          highlight="End-to-End Solutions"
          subtitle="Hands-on experience across mobile interfaces, backend APIs, relational databases, testing, and AI-assisted development workflows."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {aboutCards.map((card, index) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.48, delay: index * 0.06 }}
              whileHover={{ y: -5 }}
              className="glass-card glass-card-hover group rounded-2xl p-6"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-violet-500/25 bg-gradient-to-br from-blue-500/15 to-violet-600/20 text-sky-300 transition duration-300 group-hover:scale-105 group-hover:border-sky-400/45 group-hover:text-white">
                <DynamicIcon name={card.icon} className="h-5.5 w-5.5" />
              </div>
              <h3 className="text-lg font-bold text-white">{card.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {card.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
