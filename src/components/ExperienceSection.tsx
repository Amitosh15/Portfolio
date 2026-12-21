import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, Calendar, CheckCircle2, ChevronDown } from 'lucide-react'
import { EXPERIENCE } from '../data/resume'
import { SectionHeading, SpotlightCard } from './MotionPrimitives'

const ACCENT_MAP = {
  mint: {
    dot: 'bg-mint-400 shadow-[0_0_16px_rgba(52,211,153,0.75)]',
    badge: 'border-mint-400/30 bg-mint-400/10 text-mint-300',
    glow: 'rgba(52, 211, 153, 0.14)',
    check: 'text-mint-400',
  },
  amber: {
    dot: 'bg-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.75)]',
    badge: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    glow: 'rgba(251, 191, 36, 0.13)',
    check: 'text-amber-400',
  },
  sky: {
    dot: 'bg-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.75)]',
    badge: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
    glow: 'rgba(56, 189, 248, 0.13)',
    check: 'text-sky-400',
  },
}

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCE[0].id)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 85%'],
  })
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Work Experience"
          title="Three roles, one"
          italicAccent="upward trajectory."
          description="Progression from Frontend Developer to Backend Security Engineer to Full-Stack AI Developer at BITA Cloud Info Tech Pvt. Ltd."
        />

        <div ref={containerRef} className="relative pl-6 sm:pl-10">
          {/* Static base line */}
          <div className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-[2px] rounded-full bg-white/[0.08]" />

          {/* Scroll-linked animated progress line */}
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-[2px] origin-top rounded-full bg-gradient-to-b from-mint-400 via-amber-400 to-sky-400"
          />

          <div className="space-y-6">
            {EXPERIENCE.map((item, idx) => {
              const accent = ACCENT_MAP[item.accent]
              const isOpen = expandedId === item.id

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16, y: 18 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-6 sm:-left-10 top-7 h-4 w-4 rounded-full border-2 border-obsidian-950 ${accent.dot}`}
                  />

                  <SpotlightCard spotlightColor={accent.glow} className="p-0">
                    {/* Clickable Header */}
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? '' : item.id)}
                      className="w-full p-6 sm:p-7 text-left"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${accent.badge}`}
                            >
                              {item.badge}
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                              <Calendar size={12} />
                              {item.period}
                            </span>
                          </div>

                          <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                            {item.role}
                          </h3>

                          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-zinc-400">
                            <Briefcase size={14} className="text-zinc-500" />
                            <span className="font-medium text-zinc-300">
                              {item.company}
                            </span>
                            <span className="text-zinc-600">·</span>
                            <span>{item.projectTitle}</span>
                          </div>
                        </div>

                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300"
                        >
                          <ChevronDown size={16} />
                        </motion.span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                        {item.outcome}
                      </p>

                      {/* Tech Pills */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </button>

                    {/* Expandable Responsibilities */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden border-t border-white/[0.07] bg-obsidian-950/40"
                        >
                          <div className="p-6 sm:p-7">
                            <div className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                              Key Responsibilities &amp; Contributions
                            </div>
                            <ul className="space-y-3">
                              {item.responsibilities.map((point, i) => (
                                <motion.li
                                  key={point}
                                  initial={{ opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: i * 0.04 }}
                                  className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                                >
                                  <CheckCircle2
                                    size={16}
                                    className={`mt-0.5 shrink-0 ${accent.check}`}
                                  />
                                  <span>{point}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
