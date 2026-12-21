import { motion } from 'framer-motion'
import { Bot, GraduationCap, Languages, MapPin, Shield } from 'lucide-react'
import { PROFILE } from '../data/resume'
import { CountUpNumber, SectionHeading, SpotlightCard } from './MotionPrimitives'

export function AboutBento() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About & Snapshot"
          title="Engineering systems that are"
          italicAccent="secure & intelligent."
          description="From responsive React & Next.js interfaces to hardened JWT/RBAC backends and autonomous Google Gemini agents — built with Agile discipline."
        />

        {/* Animated Stats Strip */}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PROFILE.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <SpotlightCard
                spotlightColor={
                  idx % 2 === 0
                    ? 'rgba(52, 211, 153, 0.14)'
                    : 'rgba(251, 191, 36, 0.12)'
                }
                className="p-5 sm:p-6 h-full"
              >
                <div className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  <CountUpNumber target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1.5 text-sm font-medium text-mint-300">
                  {stat.label}
                </div>
                <div className="mt-1 font-mono text-[11px] text-zinc-500">
                  {stat.detail}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Bento Details Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Core Focus Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
            className="md:col-span-7"
          >
            <SpotlightCard className="p-6 sm:p-8 h-full">
              <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-mint-400">
                <Bot size={15} />
                <span>AI-Augmented Full-Stack Craft</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl leading-snug">
                Bridging clean full-stack architecture with practical{' '}
                <span className="font-editorial text-amber-300 text-[1.12em]">
                  Agentic AI
                </span>{' '}
                workflows.
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-400">
                Over the past 2 years at Bita Cloud Info Tech, I have progressed from
                building interactive frontend admin consoles to architecting secure MERN
                backends and shipping full-stack AI platforms powered by Google Gemini 2.5
                Flash. I leverage tools like Claude Haiku, GitHub Copilot, and Prompt
                Engineering / DOE to ship faster without compromising reliability.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {['JWT & bcrypt', 'Custom RBAC', 'Gemini 2.5 Flash', 'FastAPI', 'GitLab CI/CD', 'GitHub Actions'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Stacked Bento Cards */}
          <div className="grid gap-4 md:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              <SpotlightCard
                spotlightColor="rgba(251, 191, 36, 0.13)"
                className="p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-300 shrink-0">
                    <GraduationCap size={18} />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300">
                    {PROFILE.education.year}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-lg font-semibold text-white">
                  {PROFILE.education.degree}
                </h4>
                <p className="mt-1 text-sm text-zinc-300">
                  {PROFILE.education.institution}
                </p>
                <p className="mt-0.5 font-mono text-xs text-zinc-500">
                  {PROFILE.education.university}
                </p>
              </SpotlightCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="grid grid-cols-2 gap-4"
            >
              <SpotlightCard className="p-5">
                <Languages size={17} className="text-mint-400" />
                <div className="mt-3 font-display text-sm font-semibold text-white">
                  Languages
                </div>
                <div className="mt-1 font-mono text-xs text-zinc-400">
                  {PROFILE.languages.join(' · ')}
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-5">
                <MapPin size={17} className="text-amber-400" />
                <div className="mt-3 font-display text-sm font-semibold text-white">
                  Base
                </div>
                <div className="mt-1 font-mono text-xs text-zinc-400">
                  {PROFILE.location}
                </div>
              </SpotlightCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.24 }}
            >
              <SpotlightCard className="p-5 flex items-center gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-mint-400/25 bg-mint-400/10 text-mint-300">
                  <Shield size={16} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    Production Agile Delivery
                  </div>
                  <div className="font-mono text-[11px] text-zinc-400">
                    Jira · Scrum · Code Reviews · Automated E2E
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
