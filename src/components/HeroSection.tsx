import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { PROFILE } from '../data/resume'
import { SpotlightCard } from './MotionPrimitives'

interface HeroSectionProps {
  ready: boolean
}

const CODE_TABS = [
  {
    id: 'agent',
    label: 'agent.py',
    badge: 'Gemini 2.5',
    lines: [
      { key: 'model', val: '"gemini-2.5-flash"', color: 'text-mint-300' },
      { key: 'role', val: '"Booking & Ops Support Agent"', color: 'text-amber-300' },
      { key: 'api', val: 'FastAPI("/api/v1/assistant")', color: 'text-sky-300' },
      { key: 'rag', val: 'enabled=True  # Live catalog sync', color: 'text-zinc-300' },
      { key: 'pipeline', val: 'GitLab CI/CD + E2E Verified', color: 'text-mint-300' },
    ],
  },
  {
    id: 'rbac',
    label: 'rbac.js',
    badge: 'Security',
    lines: [
      { key: 'auth', val: 'JWT.verify(token, SECRET)', color: 'text-amber-300' },
      { key: 'hash', val: 'bcrypt.compare(pwd, digest)', color: 'text-mint-300' },
      { key: 'guard', val: 'requireRole(["admin", "ops"])', color: 'text-sky-300' },
      { key: 'routes', val: '["/inventory", "/orders", "/users"]', color: 'text-zinc-300' },
      { key: 'logout', val: 'invalidateSession & clearToken()', color: 'text-mint-300' },
    ],
  },
  {
    id: 'stack',
    label: 'stack.json',
    badge: 'Full-Stack',
    lines: [
      { key: 'frontend', val: '["React", "Next.js", "Redux", "Tailwind"]', color: 'text-mint-300' },
      { key: 'backend', val: '["Node.js", "Express", "FastAPI"]', color: 'text-amber-300' },
      { key: 'database', val: '["MongoDB", "SQL"]', color: 'text-sky-300' },
      { key: 'devops', val: '["Docker", "GitHub Actions", "GitLab"]', color: 'text-zinc-300' },
      { key: 'workflow', val: 'Agile · Jira · Copilot · Haiku', color: 'text-mint-300' },
    ],
  },
]

export function HeroSection({ ready }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState(CODE_TABS[0].id)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const currentTab = CODE_TABS.find((t) => t.id === activeTab) ?? CODE_TABS[0]

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Background atmospheric orbs */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-[520px] w-[520px] rounded-full bg-mint-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-12 right-10 h-[380px] w-[380px] rounded-full bg-amber-500/8 blur-[130px]" />
      <div className="pointer-events-none absolute inset-0 dot-matrix opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            {/* Availability Pill */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-mint-400/25 bg-mint-400/10 px-4 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint-400" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mint-300">
                {PROFILE.availability}
              </span>
            </motion.div>

            {/* Hero Display Name with clip-mask animation */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '105%' }}
                animate={ready ? { y: '0%' } : { y: '105%' }}
                transition={{ duration: 0.78, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-5xl font-bold tracking-[-0.03em] text-white sm:text-6xl xl:text-[4.6rem] leading-[1.02]"
              >
                {PROFILE.firstName}{' '}
                <span className="text-gradient-mint">{PROFILE.lastName}</span>
              </motion.h1>
            </div>

            {/* Editorial subtitle + Rotating Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-2xl sm:text-3xl text-zinc-200"
            >
              <span className="font-editorial text-[1.22em] text-zinc-300">crafting</span>
              <div className="relative inline-flex h-10 sm:h-11 items-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] px-3.5">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ y: 22, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -22, opacity: 0 }}
                    transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display text-lg font-semibold text-mint-300 sm:text-xl whitespace-nowrap"
                  >
                    {PROFILE.rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Concise Bio */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.65, delay: 0.38 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-[17px]"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.48 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-mint-400 px-6 py-3 text-sm font-semibold text-obsidian-950 transition hover:bg-mint-300 shadow-[0_0_32px_rgba(52,211,153,0.3)]"
              >
                Explore Projects
                <ArrowDownRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white transition hover:border-mint-400/50 hover:bg-white/[0.08]"
              >
                Get in Touch
                <ArrowUpRight
                  size={15}
                  className="text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-mint-300"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-transparent px-4 py-3 font-mono text-xs text-zinc-300 transition hover:border-amber-400/40 hover:text-amber-300"
              >
                {copied ? <Check size={14} className="text-mint-400" /> : <Copy size={14} />}
                {copied ? 'Email Copied!' : PROFILE.email}
              </button>
            </motion.div>
          </div>

          {/* Right Interactive Engineering Console Card */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={
              ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 28, scale: 0.96 }
            }
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <SpotlightCard
              enableTilt
              spotlightColor="rgba(52, 211, 153, 0.16)"
              className="p-0 shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
            >
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.03] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-mint-400/80" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                  <Terminal size={12} className="text-mint-400" />
                  <span>amitosh.dev</span>
                </div>
                <span className="rounded-full bg-mint-400/15 px-2 py-0.5 font-mono text-[10px] text-mint-300">
                  {currentTab.badge}
                </span>
              </div>

              {/* Interactive File Tabs */}
              <div className="flex border-b border-white/[0.07] bg-obsidian-950/40 px-2 pt-2 gap-1">
                {CODE_TABS.map((tab) => {
                  const isActive = tab.id === activeTab
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative rounded-t-lg px-3.5 py-2 font-mono text-[11px] transition-colors ${
                        isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-tab-bg"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-t-lg border-x border-t border-white/10 bg-obsidian-800/80"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* Animated Code Body */}
              <div className="p-5 font-mono text-xs leading-relaxed min-h-[210px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3"
                  >
                    {currentTab.lines.map((line, i) => (
                      <motion.div
                        key={line.key}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.055 }}
                        className="flex gap-3"
                      >
                        <span className="select-none text-zinc-600 w-4 text-right">
                          {i + 1}
                        </span>
                        <div className="flex-1 break-words">
                          <span className="text-zinc-400">{line.key}</span>
                          <span className="text-zinc-600">: </span>
                          <span className={line.color}>{line.val}</span>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Card Footer Badges */}
              <div className="grid grid-cols-2 gap-px border-t border-white/[0.08] bg-white/[0.06]">
                <div className="flex items-center gap-2.5 bg-obsidian-900/90 px-4 py-3">
                  <Sparkles size={15} className="text-mint-400 shrink-0" />
                  <div>
                    <div className="text-[11px] font-semibold text-white">AI-Native</div>
                    <div className="font-mono text-[10px] text-zinc-400">Gemini &amp; Agents</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 bg-obsidian-900/90 px-4 py-3">
                  <ShieldCheck size={15} className="text-amber-400 shrink-0" />
                  <div>
                    <div className="text-[11px] font-semibold text-white">Security-First</div>
                    <div className="font-mono text-[10px] text-zinc-400">JWT · bcrypt · RBAC</div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Kinetic Infinite Tech Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-20 border-y border-white/[0.07] py-4 marquee-mask overflow-hidden"
        >
          <div className="flex w-max animate-marquee gap-8">
            {[...PROFILE.taglineKeywords, ...PROFILE.taglineKeywords].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400"
              >
                <span className="transition-colors hover:text-mint-300">{item}</span>
                <span className="h-1 w-1 rounded-full bg-mint-400/60" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
