import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { IntroLoader } from './components/IntroLoader'
import { ScrollProgressBar } from './components/MotionPrimitives'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutBento } from './components/AboutBento'
import { ExperienceSection } from './components/ExperienceSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { ContactSection } from './components/ContactSection'

const INTRO_STORAGE_KEY = 'ak_portfolio_intro_seen_v1'

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem(INTRO_STORAGE_KEY)
    } catch {
      return true
    }
  })

  const handleIntroComplete = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, 'true')
    } catch {
      // Ignore storage errors in restricted environments
    }
    setShowIntro(false)
  }, [])

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setShowIntro(true)
  }, [])

  useEffect(() => {
    document.body.style.overflow = showIntro ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [showIntro])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian-950 text-[#F3F4F6]">
        {/* First-time visit loading animation */}
        <IntroLoader visible={showIntro} onComplete={handleIntroComplete} />

        {/* Subtle grain overlay */}
        <div className="grain-overlay" />

        {/* Scroll progress hairline */}
        <ScrollProgressBar />

        {/* Navigation */}
        <Navbar />

        {/* Main Content */}
        <main className="relative z-10">
          <HeroSection ready={!showIntro} />
          <AboutBento />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection onReplayIntro={handleReplayIntro} />
        </main>
      </div>
    </MotionConfig>
  )
}

export default App
