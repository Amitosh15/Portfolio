import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  RotateCcw,
  Send,
} from 'lucide-react'
import { PROFILE } from '../data/resume'
import { SectionHeading, SpotlightCard } from './MotionPrimitives'

interface ContactSectionProps {
  onReplayIntro: () => void
}

export function ContactSection({ onReplayIntro }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // Fallback ignored cleanly
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSubmitted(true)
  }

  const mailtoLink = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name || 'Hiring Team'}`,
  )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`

  return (
    <section id="contact" className="relative pt-24 pb-12 md:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Get in Touch"
          title="Let’s build something"
          italicAccent="remarkable together."
          description="Open to full-stack developer roles, AI & agentic platform projects, and freelance collaborations."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact Cards Column */}
          <div className="space-y-4 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5 }}
            >
              <SpotlightCard className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-mint-400/25 bg-mint-400/10 text-mint-300">
                      <Mail size={19} />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                        Email
                      </div>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="mt-0.5 block text-sm sm:text-base font-medium text-white hover:text-mint-300 transition break-all"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition hover:border-mint-400/40 hover:text-mint-300"
                  >
                    {copiedEmail ? (
                      <Check size={15} className="text-mint-400" />
                    ) : (
                      <Copy size={15} />
                    )}
                  </button>
                </div>
              </SpotlightCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <SpotlightCard className="p-6">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  <span className="h-2 w-2 rounded-full bg-mint-400 animate-pulse" />
                  <span>Quick Links</span>
                </div>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={PROFILE.linkedinUrl}
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-mint-400/40 hover:text-white"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight
                      size={14}
                      className="text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-mint-300"
                    />
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-mint-400/40 hover:text-white"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight
                      size={14}
                      className="text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-mint-300"
                    />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-mint-400/40 hover:text-white"
                  >
                    <span>Direct Mail</span>
                    <ArrowUpRight
                      size={14}
                      className="text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-mint-300"
                    />
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>

          {/* Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="p-6 sm:p-8 h-full">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[300px] flex-col items-center justify-center text-center py-6"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-mint-400/30 bg-mint-400/15 text-mint-300">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    Message Drafted!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-zinc-400">
                    Thanks, {name}. Click below to send this directly via your email
                    client to <span className="text-zinc-200">{PROFILE.email}</span>.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={mailtoLink}
                      className="inline-flex items-center gap-2 rounded-full bg-mint-400 px-6 py-2.5 text-sm font-semibold text-obsidian-950 transition hover:bg-mint-300"
                    >
                      <Send size={15} />
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setName('')
                        setEmail('')
                        setMessage('')
                      }}
                      className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-zinc-300 transition hover:border-white/30 hover:text-white"
                    >
                      Send Another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full rounded-xl border border-white/10 bg-obsidian-950/70 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-mint-400/60"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@company.com"
                        className="w-full rounded-xl border border-white/10 bg-obsidian-950/70 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-mint-400/60"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the role, project, or collaboration..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-obsidian-950/70 px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-mint-400/60"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-mint-400 px-7 py-3 text-sm font-semibold text-obsidian-950 transition hover:bg-mint-300 shadow-[0_0_28px_rgba(52,211,153,0.28)]"
                  >
                    <span>Send Message</span>
                    <Send
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                </form>
              )}
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-20 border-t border-white/[0.08] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-mono text-xs text-zinc-500">
            © {new Date().getFullYear()} {PROFILE.name} · Crafted with React, Framer Motion &amp; Tailwind CSS.
          </div>

          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400 transition hover:border-mint-400/40 hover:text-mint-300"
          >
            <RotateCcw size={12} />
            Replay Intro
          </button>
        </footer>
      </div>
    </section>
  )
}
