import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { additionalKnowledge, skillCategories } from '../data/portfolioData'
import { DynamicIcon } from './IconMap'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory)

  return (
    <section id="skills" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Tools & Technologies"
          highlight="I Work With"
          subtitle="A focused stack spanning cross-platform mobile development, backend API engineering, relational databases, and modern developer tooling."
        />

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2.5">
          {[
            { id: 'all', label: 'All Categories' },
            ...skillCategories.map((c) => ({ id: c.id, label: c.title })),
          ].map((tab) => {
            const isActive = selectedCategory === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`relative rounded-xl px-4 py-2 text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'border border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillFilterActive"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-blue-600/80 to-violet-600/80 shadow-lg shadow-violet-900/40"
                  />
                )}
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Category Cards Grid */}
        <div
          className={`grid gap-6 ${
            selectedCategory === 'all' ? 'md:grid-cols-2' : 'mx-auto max-w-2xl grid-cols-1'
          }`}
        >
          {filteredCategories.map((category, catIndex) => (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: catIndex * 0.07 }}
              className="glass-card glass-card-hover group rounded-2xl p-6 sm:p-7"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/70 bg-gradient-to-br ${category.accent} ${category.iconColor}`}
                  >
                    <DynamicIcon name={category.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{category.title}</h3>
                    <p className="text-xs text-slate-400 sm:text-sm">
                      {category.description}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-400">
                  {category.skills.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -3, scale: 1.015 }}
                    transition={{ duration: 0.2 }}
                    className={`flex items-center gap-3 rounded-xl border border-slate-800/90 bg-slate-900/65 px-3.5 py-3 transition hover:border-violet-400/45 hover:bg-slate-900/95 hover:shadow-md hover:shadow-blue-950/50 ${category.borderAccent}`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/60 bg-slate-950/80 text-sky-300">
                      <DynamicIcon name={skill.icon} className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {skill.name}
                      </p>
                      <p className="truncate text-[11px] text-slate-400">
                        {skill.tag}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Knowledge Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="glass-card mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl px-6 py-5 sm:flex-row"
        >
          <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-200">
            <Sparkles className="h-4.5 w-4.5 text-violet-400" />
            <span>Additional Knowledge</span>
          </div>
          <div className="flex flex-wrap justify-center gap-2 sm:justify-end">
            {additionalKnowledge.map((item) => (
              <span
                key={item}
                className="rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1.5 text-xs font-medium text-sky-200"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
