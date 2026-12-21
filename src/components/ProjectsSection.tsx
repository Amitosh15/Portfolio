import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Layers,
  Lock,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react'
import { PROJECTS, ProjectItem } from '../data/resume'
import { SectionHeading, SpotlightCard } from './MotionPrimitives'

const FILTERS = ['All', 'Full-Stack & AI', 'Backend & Security', 'Frontend & Admin'] as const

function ProjectVisualMockup({ type }: { type: ProjectItem['mockupType'] }) {
  if (type === 'ai-booking') {
    return (
      <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.08] bg-gradient-to-br from-mint-500/15 via-obsidian-900 to-obsidian-950 p-4">
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-mint-300">
            <Bot size={12} /> gemini-2.5-flash agent
          </span>
          <span className="rounded bg-mint-400/15 px-1.5 py-0.5 text-mint-300">LIVE</span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="max-w-[82%] rounded-xl rounded-tl-sm border border-white/10 bg-obsidian-800/90 px-3 py-2 text-[11px] text-zinc-300">
            “Recommend a birthday balloon arch package under budget.”
          </div>
          <div className="ml-auto max-w-[86%] rounded-xl rounded-tr-sm border border-mint-400/25 bg-mint-500/15 px-3 py-2 text-[11px] text-mint-100 flex items-center gap-1.5">
            <Sparkles size={11} className="text-mint-300 shrink-0" />
            <span>Matched Luxe Pastel Package · Slot available!</span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {['Orders', 'Revenue', 'Bookings'].map((m, i) => (
            <div
              key={m}
              className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2 py-1.5"
            >
              <div className="font-mono text-[9px] text-zinc-500 uppercase">{m}</div>
              <div className="mt-0.5 font-display text-xs font-semibold text-white">
                {i === 0 ? 'Active' : i === 1 ? 'Tracked' : 'Instant'}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (type === 'grocery-rbac') {
    return (
      <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.08] bg-gradient-to-br from-amber-500/15 via-obsidian-900 to-obsidian-950 p-4">
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-amber-300">
            <Lock size={12} /> auth.middleware.js
          </span>
          <span className="rounded bg-amber-400/15 px-1.5 py-0.5 text-amber-300">RBAC</span>
        </div>
        <div className="mt-3 space-y-1.5 font-mono text-[10px]">
          {[
            { route: '/api/inventory/update', role: 'ADMIN', ok: true },
            { route: '/api/orders/fulfill', role: 'ADMIN', ok: true },
            { route: '/api/cart/checkout', role: 'USER', ok: true },
          ].map((row) => (
            <div
              key={row.route}
              className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-obsidian-800/80 px-2.5 py-1.5"
            >
              <span className="text-zinc-300 truncate mr-2">{row.route}</span>
              <span className="shrink-0 rounded bg-amber-400/15 px-1.5 py-0.5 text-[9px] text-amber-300">
                {row.role}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-lg border border-mint-400/20 bg-mint-500/10 px-2.5 py-1.5 font-mono text-[10px] text-mint-300">
          <span>bcrypt hash + JWT session</span>
          <span>200 OK</span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.08] bg-gradient-to-br from-sky-500/15 via-obsidian-900 to-obsidian-950 p-4">
      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
        <span className="inline-flex items-center gap-1.5 text-sky-300">
          <ShoppingBag size={12} /> admin.dashboard
        </span>
        <span className="rounded bg-sky-400/15 px-1.5 py-0.5 text-sky-300">REDUX</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-white/[0.08] bg-obsidian-800/80 p-2.5">
          <div className="font-mono text-[9px] uppercase text-zinc-500">Catalog CRUD</div>
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-sky-400/40" />
            <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
            <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
          </div>
        </div>
        <div className="rounded-lg border border-white/[0.08] bg-obsidian-800/80 p-2.5">
          <div className="font-mono text-[9px] uppercase text-zinc-500">Order Pipeline</div>
          <div className="mt-2 flex items-end gap-1.5 h-8">
            <span className="w-full rounded-t bg-sky-400/40 h-[45%]" />
            <span className="w-full rounded-t bg-sky-400/60 h-[72%]" />
            <span className="w-full rounded-t bg-mint-400/80 h-[95%]" />
            <span className="w-full rounded-t bg-sky-400/50 h-[62%]" />
          </div>
        </div>
      </div>
      <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-zinc-400">
        <span>Products · Orders · Users</span>
        <span className="text-sky-300">Synced</span>
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const [selected, setSelected] = useState<ProjectItem | null>(null)

  const filtered =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
          <div className="max-w-2xl [&>div]:mb-0">
            <SectionHeading
              index="03"
              eyebrow="Featured Builds"
              title="Production platforms"
              italicAccent="shipped end-to-end."
              description="Interactive case studies from real commercial projects across AI agents, secure backend architecture, and e-commerce operations."
            />
          </div>

          {/* Animated Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 rounded-full border border-white/10 bg-obsidian-900/70 p-1.5 self-start md:self-auto">
            {FILTERS.map((item) => {
              const active = filter === item
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active ? 'text-obsidian-950' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-mint-400"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="h-full"
              >
                <SpotlightCard
                  enableTilt
                  onClick={() => setSelected(project)}
                  spotlightColor={
                    project.accent === 'mint'
                      ? 'rgba(52, 211, 153, 0.16)'
                      : project.accent === 'amber'
                        ? 'rgba(251, 191, 36, 0.14)'
                        : 'rgba(56, 189, 248, 0.14)'
                  }
                  className="flex h-full cursor-pointer flex-col"
                >
                  <ProjectVisualMockup type={project.mockupType} />

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                        {project.category}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">
                        {project.period}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold text-white transition-colors group-hover:text-mint-300">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-zinc-400">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400 flex-1">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="rounded-md border border-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-zinc-500">
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs font-semibold text-white">
                      <span className="group-hover:text-mint-300 transition-colors">
                        Inspect Case Study
                      </span>
                      <ArrowUpRight
                        size={15}
                        className="text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-mint-300"
                      />
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Modal Drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-obsidian-900 shadow-[0_32px_100px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-obsidian-950/80 text-zinc-300 transition hover:border-mint-400/50 hover:text-white"
              >
                <X size={16} />
              </button>

              <ProjectVisualMockup type={selected.mockupType} />

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-mint-300">
                  <span>{selected.category}</span>
                  <span className="text-zinc-600">·</span>
                  <span className="text-zinc-400">{selected.period}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                  {selected.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  {selected.subtitle} — {selected.company}
                </p>

                {/* Metrics Row */}
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {selected.impactMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        {m.label}
                      </div>
                      <div className="mt-1 font-display text-sm sm:text-base font-semibold text-white">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-sm sm:text-base leading-relaxed text-zinc-300">
                  {selected.summary}
                </p>

                <div className="mt-6">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                    <CheckCircle2 size={13} className="text-mint-400" />
                    Key Highlights
                  </div>
                  <ul className="space-y-2.5">
                    {selected.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                    <Layers size={13} className="text-amber-400" />
                    Architecture Snapshot
                  </div>
                  <div className="space-y-2">
                    {selected.architecture.map((line) => (
                      <div
                        key={line}
                        className="rounded-lg border border-white/[0.07] bg-obsidian-950/60 px-3.5 py-2 font-mono text-xs text-zinc-300"
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-mint-400/25 bg-mint-400/10 px-3 py-1 font-mono text-[11px] text-mint-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
