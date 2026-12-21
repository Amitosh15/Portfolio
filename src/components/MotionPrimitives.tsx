import React, { useEffect, useRef, useState } from 'react'
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion'

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-mint-500 via-mint-300 to-amber-400"
    />
  )
}

interface TextRevealProps {
  text: string
  className?: string
  delay?: number
  as?: 'h1' | 'h2' | 'h3' | 'p'
  onMount?: boolean
}

export function TextReveal({
  text,
  className = '',
  delay = 0,
  as = 'h2',
  onMount = false,
}: TextRevealProps) {
  const words = text.split(' ')
  const Tag = motion[as]

  return (
    <Tag
      className={className}
      initial="hidden"
      {...(onMount
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: { once: true, amount: 'some' } })}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.045,
            delayChildren: delay,
          },
        },
      }}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '108%', opacity: 0 },
              visible: {
                y: '0%',
                opacity: 1,
                transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

interface SpotlightCardProps {
  children: React.ReactNode
  className?: string
  spotlightColor?: string
  enableTilt?: boolean
  onClick?: () => void
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(52, 211, 153, 0.14)',
  enableTilt = false,
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(0, { stiffness: 220, damping: 22 })
  const rotateY = useSpring(0, { stiffness: 220, damping: 22 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    mouseX.set(x)
    mouseY.set(y)

    if (enableTilt) {
      const px = (x / rect.width - 0.5) * 2
      const py = (y / rect.height - 0.5) * 2
      rotateX.set(-py * 4.5)
      rotateY.set(px * 4.5)
    }
  }

  const handleLeave = () => {
    setHovered(false)
    if (enableTilt) {
      rotateX.set(0)
      rotateY.set(0)
    }
  }

  const background = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 72%)`

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={
        enableTilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
            }
          : undefined
      }
      className={`group relative overflow-hidden rounded-2xl card-hairline transition-colors duration-300 hover:border-white/20 ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background,
          opacity: hovered ? 1 : 0,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  )
}

interface CountUpProps {
  target: number
  suffix?: string
  duration?: number
}

export function CountUpNumber({ target, suffix = '', duration = 1.4 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 'some' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    let raf = 0
    const frame = (now: number) => {
      const t = Math.min((now - start) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(Math.round(eased * target))
      if (t < 1) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  )
}

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  italicAccent?: string
  description?: string
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  italicAccent,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 md:mb-16 max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.5 }}
        className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-mint-400"
      >
        <span className="rounded border border-mint-400/30 bg-mint-400/10 px-2 py-0.5 text-[11px]">
          {index}
        </span>
        <span className="text-zinc-400">{eyebrow}</span>
      </motion.div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl leading-[1.08]">
        <TextReveal as="h2" text={title} />
        {italicAccent && (
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial font-normal text-mint-300 text-[1.14em] ml-2.5 inline-block"
          >
            {italicAccent}
          </motion.span>
        )}
      </h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-4 text-base leading-relaxed text-zinc-400 md:text-lg"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
