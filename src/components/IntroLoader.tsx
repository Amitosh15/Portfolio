import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROFILE } from '../data/resume'

interface IntroLoaderProps {
  visible: boolean
  onComplete: () => void
}

const BOOT_MESSAGES = [
  'initializing runtime environment...',
  'loading full-stack & AI modules...',
  'verifying jwt / rbac architecture...',
  'mounting interactive portfolio...',
  'ready.',
]

export function IntroLoader({ visible, onComplete }: IntroLoaderProps) {
  const [progress, setProgress] = useState(0)
  const [msgIndex, setMsgIndex] = useState(0)

  useEffect(() => {
    if (!visible) return

    setProgress(0)
    setMsgIndex(0)

    const start = performance.now()
    const duration = 2150 // crisp ~2.1s cinematic intro

    let rafId = 0
    const tick = (now: number) => {
      const elapsed = now - start
      const raw = Math.min(elapsed / duration, 1)
      // Smooth ease-out cubic feel
      const eased = 1 - Math.pow(1 - raw, 2.4)
      const pct = Math.round(eased * 100)
      setProgress(pct)

      if (pct >= 92) setMsgIndex(4)
      else if (pct >= 70) setMsgIndex(3)
      else if (pct >= 45) setMsgIndex(2)
      else if (pct >= 20) setMsgIndex(1)
      else setMsgIndex(0)

      if (raw < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(onComplete, 260)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [visible, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#07080B] px-6 py-8 md:px-12 md:py-10 overflow-hidden"
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute inset-0 dot-matrix opacity-40" />
          <motion.div
            initial={{ opacity: 0.15, scale: 0.8 }}
            animate={{ opacity: 0.45, scale: 1.15 }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint-500/20 blur-[120px]"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-zinc-400 uppercase"
            >
              <span className="h-2 w-2 rounded-full bg-mint-400 animate-pulse" />
              <span>Portfolio // 2027</span>
            </motion.div>

            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              onClick={onComplete}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-300 transition hover:border-mint-400/50 hover:text-mint-300"
            >
              Skip →
            </motion.button>
          </div>

          {/* Center Emblem & Name Reveal */}
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.78, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-7 flex h-24 w-24 items-center justify-center rounded-2xl border border-mint-400/30 bg-obsidian-850/90 shadow-[0_0_50px_rgba(16,185,129,0.18)]"
            >
              <svg viewBox="0 0 80 80" className="absolute inset-0 h-full w-full">
                <motion.rect
                  x="4"
                  y="4"
                  width="72"
                  height="72"
                  rx="14"
                  fill="none"
                  stroke="url(#loaderGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="280"
                  initial={{ strokeDashoffset: 280 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                />
                <defs>
                  <linearGradient id="loaderGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#34D399" />
                    <stop offset="100%" stopColor="#FBBF24" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="font-display text-3xl font-bold tracking-tight text-white">
                {PROFILE.initials}
                <span className="text-mint-400">.</span>
              </span>
            </motion.div>

            {/* Clip-mask name animation */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
              >
                {PROFILE.firstName}{' '}
                <span className="font-editorial font-normal text-mint-300">
                  {PROFILE.lastName}
                </span>
              </motion.h1>
            </div>

            <div className="mt-2.5 overflow-hidden">
              <motion.p
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-xs uppercase tracking-[0.26em] text-zinc-400 sm:text-sm"
              >
                Full-Stack Developer · AI &amp; Agentic Systems
              </motion.p>
            </div>

            {/* Live terminal line */}
            <div className="mt-8 h-6 overflow-hidden font-mono text-xs text-mint-300/90">
              <AnimatePresence mode="wait">
                <motion.div
                  key={msgIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center gap-2"
                >
                  <span className="text-amber-400">&gt;</span>
                  <span>{BOOT_MESSAGES[msgIndex]}</span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Progress Bar & Counter */}
          <div className="relative z-10 flex flex-col gap-3">
            <div className="flex items-end justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                Loading Experience
              </span>
              <span className="font-display text-4xl font-semibold tabular-nums tracking-tight text-white md:text-6xl">
                {String(progress).padStart(2, '0')}
                <span className="text-mint-400 text-2xl md:text-3xl">%</span>
              </span>
            </div>

            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-mint-400 via-mint-300 to-amber-400"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
