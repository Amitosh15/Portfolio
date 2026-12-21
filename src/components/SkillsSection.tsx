import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, Bot, Code2, Server, Workflow } from 'lucide-react'
import { CERTIFICATES, SKILL_GROUPS, SkillGroup } from '../data/resume'
import { SectionHeading, SpotlightCard } from './MotionPrimitives'

const GROUP_ICONS: Record<SkillGroup['id'], typeof Code2> = {
  frontend: Code2,
  backend: Server,
  ai: Bot,
  devops: Workflow,
}

const GROUP_COLORS: Record<SkillGroup['id'], { text: string; bg: string; glow: string }> = {
  frontend: {
    text: 'text-mint-300',
    bg: 'bg-mint-400/10 border-mint-400/25',
    glow: 'rgba(52, 211, 153, 0.14)',
  },
  backend: {
    text: 'text-amber-300',
    bg: 'bg-amber-400/10 border-amber-400/25',
    glow: 'rgba(251, 191, 36, 0.13)',
  },
  ai: {
    text: 'text-emerald-300',
    bg: 'bg-emerald-400/10 border-emerald-400/25',
    glow: 'rgba(16, 185, 129, 0.15)',
  },
  devops: {
    text: 'text-sky-300',
    bg: 'bg-sky-400/10 border-sky-400/25',
    glow: 'rgba(56, 189, 248, 0.13)',
  },
}

export function SkillsSection() {
  const [selected, setSelected] = useState<'all' | SkillGroup['id']>('all')

  const visibleGroups =
    selected === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selected)

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
          <div className="max-w-2xl [&>div]:mb-0">
            <SectionHeading
              index="04"
              eyebrow="Skills & Arsenal"
              title="Tools powering my"
              italicAccent="engineering stack."
              description="Curated across frontend interfaces, hardened backend APIs, Agentic AI orchestration, and automated CI/CD delivery."
            />
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-full border border-white/10 bg-obsidian-900/70 p-1.5 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setSelected('all')}
              className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                selected === 'all' ? 'text-obsidian-950' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {selected === 'all' && (
                <motion.span
                  layoutId="skills-tab-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-mint-400"
                />
              )}
              <span className="relative z-10">All</span>
            </button>
            {SKILL_GROUPS.map((g) => {
              const active = selected === g.id
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelected(g.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active ? 'text-obsidian-950' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-mint-400"
                    />
                  )}
                  <span className="relative z-10">{g.shortLabel}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Skill Cards */}
        <motion.div
          layout
          className={`grid grid-cols-1 gap-5 ${
            visibleGroups.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => {
              const Icon = GROUP_ICONS[group.id]
              const colors = GROUP_COLORS[group.id]
              return (
                <motion.div
                  key={group.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                >
                  <SpotlightCard spotlightColor={colors.glow} className="p-6 sm:p-7 h-full">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${colors.bg} ${colors.text}`}
                      >
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                          {group.title}
                        </h3>
                        <p className="mt-1 text-sm text-zinc-400">{group.description}</p>
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {group.items.map((item, i) => (
                        <motion.div
                          key={item.name}
                          initial={{ opacity: 0, y: 8 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 'some' }}
                          transition={{ delay: i * 0.03 }}
                          whileHover={{ y: -2 }}
                          className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-2.5 transition-colors hover:border-white/20 hover:bg-white/[0.06]"
                        >
                          <span className="text-sm font-medium text-zinc-200">
                            {item.name}
                          </span>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-wider ${colors.text}`}
                          >
                            {item.tag}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* Certifications */}
        <div className="mt-16">
          <div className="mb-5 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-zinc-400">
            <Award size={15} className="text-amber-400" />
            <span>Certifications</span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CERTIFICATES.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <SpotlightCard
                  spotlightColor="rgba(251, 191, 36, 0.12)"
                  className="p-6 h-full"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-300">
                        {cert.credentialType}
                      </span>
                      <h4 className="mt-1.5 font-display text-lg font-bold text-white">
                        {cert.title}
                      </h4>
                      <p className="mt-0.5 text-sm font-medium text-zinc-300">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300">
                      {cert.date}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-zinc-400">{cert.description}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
