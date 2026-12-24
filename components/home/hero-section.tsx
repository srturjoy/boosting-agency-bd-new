"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Rocket, Users, DollarSign, ShieldCheck, Globe } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { useLanguage } from "@/lib/language-context"
import { HeroImageCarousel } from "@/components/home/hero-image-carousel"

// Distant Particle Network - Clean, subtle, far from content
function DistantParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    // 100% Mobile Speed Optimization: Skip continuous canvas animation on mobile devices or reduced motion
    if (typeof window !== "undefined") {
      const isMobile = window.innerWidth < 768 || window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (isMobile) {
        return
      }
    }

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let isVisible = true

    // Pause animation when scrolled out of viewport to save 100% CPU/GPU
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
    })
    observer.observe(canvas)

    let particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      opacity: number
      pulseSpeed: number
      pulseOffset: number
      color: string
    }> = []

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      initParticles()
    }

    const initParticles = () => {
      const particleCount = Math.min(25, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 35000))
      particles = []
      
      const colors = [
        "rgba(59, 130, 246, ",
        "rgba(96, 165, 250, ",
        "rgba(147, 197, 253, ",
      ]
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.offsetWidth,
          y: Math.random() * canvas.offsetHeight,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          size: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.25 + 0.1,
          pulseSpeed: Math.random() * 0.008 + 0.004,
          pulseOffset: Math.random() * Math.PI * 2,
          color: colors[Math.floor(Math.random() * colors.length)],
        })
      }
    }

    const animate = (time: number) => {
      if (!isVisible || document.hidden) {
        animationFrameId = requestAnimationFrame(animate)
        return
      }

      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)

      particles.forEach((particle, i) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0) particle.x = canvas.offsetWidth
        if (particle.x > canvas.offsetWidth) particle.x = 0
        if (particle.y < 0) particle.y = canvas.offsetHeight
        if (particle.y > canvas.offsetHeight) particle.y = 0

        const pulsingOpacity =
          particle.opacity * (0.6 + 0.4 * Math.sin(time * particle.pulseSpeed + particle.pulseOffset))

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size * 2, 0, Math.PI * 2)
        ctx.fillStyle = `${particle.color}${pulsingOpacity})`
        ctx.fill()

        particles.slice(i + 1).forEach((other) => {
          const dx = particle.x - other.x
          const dy = particle.y - other.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 80) {
            const lineOpacity = (1 - distance / 80) * 0.06
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(other.x, other.y)
            ctx.strokeStyle = `rgba(59, 130, 246, ${lineOpacity})`
            ctx.lineWidth = 0.3
            ctx.stroke()
          }
        })
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener("resize", resize)
    animationFrameId = requestAnimationFrame(animate)

    return () => {
      observer.disconnect()
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.7 }}
    />
  )
}

// Typewriter Animation Component — renders full headline in SSR HTML without trailing pipe
function TypewriterText({ words }: { words: string[] }) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState(words[0] || "Data-Driven Digital Marketing")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    setCurrentWordIndex(0)
    setCurrentText(words[0] || "Data-Driven Digital Marketing")
    setIsDeleting(false)
  }, [words])

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }

    const currentWord = words[currentWordIndex]
    const typingSpeed = isDeleting ? 50 : 100
    const pauseTime = 2200

    if (!isDeleting && currentText === currentWord) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseTime)
      return () => clearTimeout(timeout)
    }

    if (isDeleting && currentText === "") {
      setIsDeleting(false)
      setCurrentWordIndex((prev) => (prev + 1) % words.length)
      return
    }

    const timeout = setTimeout(() => {
      if (isDeleting) {
        setCurrentText(currentWord.substring(0, currentText.length - 1))
      } else {
        setCurrentText(currentWord.substring(0, currentText.length + 1))
      }
    }, typingSpeed)

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentWordIndex, words])

  return (
    <span
      className="relative"
      style={{
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
        textRendering: "optimizeLegibility",
        backfaceVisibility: "hidden",
        transform: "translateZ(0)",
      }}
    >
      {currentText}
      <span
        aria-hidden="true"
        className="inline-block w-[3px] h-[0.85em] align-middle ml-1.5 bg-current animate-pulse"
      />
    </span>
  )
}

// Animated Counter Component — keeps real number in SSR HTML (never outputs 0)
function AnimatedCounter({
  value,
  suffix = "",
  className = "",
}: {
  value: string
  suffix?: string
  className?: string
}) {
  const [displayValue, setDisplayValue] = useState(value)
  const [settled, setSettled] = useState(false)
  const hasAnimatedRef = useRef(false)
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    setDisplayValue(value)
  }, [value])

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }

    const match = value.match(/^([^0-9]*)([\d,.]+)(.*)$/)
    if (!match) return

    const [, prefix, rawNum, trailing] = match
    const hasComma = rawNum.includes(",")
    const numericValue = parseFloat(rawNum.replace(/,/g, ""))
    if (Number.isNaN(numericValue) || numericValue <= 0) return

    const useDecimalDuringAnim = numericValue < 10 && numericValue % 1 === 0
    const formatNumber = (n: number) => {
      if (useDecimalDuringAnim) {
        return Math.max(0.5, Number(n.toFixed(1))).toString()
      }
      const rounded = numericValue % 1 === 0 ? Math.round(n) : Number(n.toFixed(1))
      return hasComma ? rounded.toLocaleString("en-US") : rounded.toString()
    }

    let rafId = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true
          const startValue = numericValue * 0.65
          const duration = 1150
          const startTime = performance.now()

          const tick = (now: number) => {
            const elapsed = now - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 4)
            const current = startValue + (numericValue - startValue) * eased

            if (progress >= 1) {
              setDisplayValue(value)
              setSettled(true)
            } else {
              setDisplayValue(`${prefix}${formatNumber(current)}${trailing}`)
              rafId = window.requestAnimationFrame(tick)
            }
          }

          rafId = window.requestAnimationFrame(tick)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      observer.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [value])

  return (
    <p
      ref={ref}
      aria-label={`${value}${suffix}`}
      data-counter-value={`${value}${suffix}`}
      className={`text-lg sm:text-2xl xl:text-[26px] font-extrabold tracking-tight tabular-nums leading-none transition-all duration-500 ${
        settled ? "drop-shadow-[0_0_12px_rgba(34,211,238,0.22)]" : ""
      } ${className || "text-slate-900 dark:text-white"}`}
    >
      {displayValue}
      {suffix}
    </p>
  )
}

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [activeStatIndex, setActiveStatIndex] = useState<number>(0)
  const [isStatsHovered, setIsStatsHovered] = useState(false)
  const heroRef = useRef<HTMLElement>(null)
  const { language, t } = useLanguage()
  const isEnglish = language === "en"

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      isStatsHovered ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }

    const interval = setInterval(() => {
      if (!document.hidden) {
        setActiveStatIndex((prev) => (prev + 1) % 5)
      }
    }, 2400)

    return () => clearInterval(interval)
  }, [isStatsHovered])

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.innerWidth < 1024 ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }

    let rafId = 0
    const handleMouseMove = (e: MouseEvent) => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        if (!heroRef.current) return
        const rect = heroRef.current.getBoundingClientRect()
        const x = (e.clientX - rect.left - rect.width / 2) / rect.width
        const y = (e.clientY - rect.top - rect.height / 2) / rect.height
        setMousePosition({ x, y })
      })
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section 
      ref={heroRef} 
      className="relative overflow-hidden min-h-[90vh] bg-background"
    >
      {/* Clean white-to-light-gray gradient base */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />
      
      {/* Distant particle network - far from content */}
      <DistantParticleNetwork />
      
      {/* Very subtle ambient glow - far corners only */}
      <div 
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, transparent 70%)",
        }}
      />
      <div 
        className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(251, 191, 193, 0.05) 0%, transparent 70%)",
        }}
      />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Text Content with High Contrast */}
          <div 
            className="max-w-2xl"
            style={{
              transform: `translate(${mousePosition.x * -3}px, ${mousePosition.y * -3}px)`,
              transition: "transform 0.4s ease-out",
              // Prevent blurry text during transforms
              WebkitFontSmoothing: "antialiased",
              backfaceVisibility: "hidden",
              willChange: "transform",
            }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 dark:bg-blue-950/60 px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold text-blue-700 dark:text-cyan-300 mb-5 sm:mb-6 border border-blue-200 dark:border-cyan-500/30 shadow-sm max-w-full">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 dark:bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600 dark:bg-cyan-400"></span>
              </span>
              <span className="truncate">{t("heroTagline")}</span>
            </div>
            
            {/* Main Heading - Deep black with dynamic typewriter effect */}
            <h1 
              className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance"
              style={{
                WebkitFontSmoothing: "antialiased",
                MozOsxFontSmoothing: "grayscale",
                textRendering: "optimizeLegibility",
              }}
            >
              <span className="text-slate-900 dark:text-slate-100">
                {t("heroTitle1")}{" "}
              </span>
              <span className="relative inline-block max-w-full sm:min-w-[280px] text-blue-600 dark:text-cyan-300 font-extrabold">
                <TypewriterText 
                  words={
                    isEnglish 
                      ? [
                          "Data-Driven Digital Marketing",
                          "E-Commerce Growth Systems",
                          "Performance Advertising",
                          "CRO & COD Optimization",
                          "AI Marketing Automation",
                        ]
                      : [
                          "ডেটা-চালিত ডিজিটাল মার্কেটিং",
                          "ই-কমার্স গ্রোথ সিস্টেম",
                          "পারফরম্যান্স বিজ্ঞাপন",
                          "CRO ও COD অপটিমাইজেশন",
                          "এআই মার্কেটিং অটোমেশন",
                        ]
                  } 
                />
                <span 
                  className="absolute -inset-2 rounded-lg -z-10 opacity-15 blur-lg pointer-events-none"
                  style={{ background: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)" }}
                />
              </span>
            </h1>
            
            {/* Subheading - High contrast for legibility */}
            <p className="mt-6 text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
              {t("heroDescription")}
            </p>
            
            {/* Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button 
                asChild 
                size="lg" 
                className="gradient-primary text-white btn-3d font-semibold shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300 group relative overflow-hidden"
              >
                <Link href="/contact">
                  <span className="relative z-10 flex items-center">
                    {t("getFreeConsultation")}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                asChild 
                className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-slate-200 dark:border-slate-600 text-slate-700 dark:text-white hover:bg-white dark:hover:bg-slate-700 hover:border-cyan-400 dark:hover:border-cyan-400 hover:text-slate-900 dark:hover:text-white transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <Link href="/portfolio">
                  <Play className="mr-2 h-4 w-4 text-cyan-500" />
                  {t("viewOurWork")}
                </Link>
              </Button>
            </div>
            
            {/* Premium Animated Bento Stats Dock — Zero Overlap, Responsive, Crawler-Safe */}
            <div
              onMouseEnter={() => setIsStatsHovered(true)}
              onMouseLeave={() => setIsStatsHovered(false)}
              className="mt-9 rounded-2xl sm:rounded-3xl p-2.5 sm:p-3.5 relative overflow-hidden border border-slate-200/90 dark:border-cyan-500/25 bg-white/80 dark:bg-slate-900/75 backdrop-blur-xl shadow-xl shadow-blue-900/5 dark:shadow-cyan-500/10"
              style={{
                transform: `translate(${mousePosition.x * 2}px, ${mousePosition.y * 2}px)`,
                transition: "transform 0.4s ease-out",
              }}
            >
              {/* Animated sweeping top energy beam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] overflow-hidden"
              >
                <div className="hero-beam-sweep h-full w-1/2 bg-gradient-to-r from-transparent via-cyan-400 to-emerald-400 opacity-85" />
              </div>

              {/* Subtle top glass reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/50 to-transparent dark:from-cyan-400/[0.04]"
              />

              <div className="relative grid grid-cols-2 sm:grid-cols-6 gap-2 sm:gap-2.5">
                {[
                  {
                    value: "5,000+",
                    label: t("campaignsDelivered"),
                    icon: Rocket,
                    span: "col-span-1 sm:col-span-2",
                    accentText: "text-cyan-600 dark:text-cyan-400",
                    iconBg: "bg-cyan-500/10 dark:bg-cyan-400/15 border-cyan-500/25",
                    glowBar: "from-cyan-400 via-blue-500 to-cyan-400",
                    activeRing: "border-cyan-400/70 dark:border-cyan-400/60 shadow-cyan-500/15",
                  },
                  {
                    value: "1,000+",
                    label: t("happyClients"),
                    icon: Users,
                    span: "col-span-1 sm:col-span-2",
                    accentText: "text-blue-600 dark:text-sky-400",
                    iconBg: "bg-blue-500/10 dark:bg-sky-400/15 border-blue-500/25",
                    glowBar: "from-blue-400 via-cyan-400 to-blue-400",
                    activeRing: "border-blue-400/70 dark:border-sky-400/60 shadow-blue-500/15",
                  },
                  {
                    value: "$5M+",
                    label: t("adSpendManaged"),
                    icon: DollarSign,
                    span: "col-span-1 sm:col-span-2",
                    accentText: "text-emerald-600 dark:text-emerald-400",
                    iconBg: "bg-emerald-500/10 dark:bg-emerald-400/15 border-emerald-500/25",
                    glowBar: "from-emerald-400 via-teal-400 to-emerald-400",
                    activeRing: "border-emerald-400/70 dark:border-emerald-400/60 shadow-emerald-500/15",
                  },
                  {
                    value: "98%",
                    label: t("clientRetention"),
                    icon: ShieldCheck,
                    span: "col-span-1 sm:col-span-3",
                    accentText: "text-indigo-600 dark:text-indigo-300",
                    iconBg: "bg-indigo-500/10 dark:bg-indigo-400/15 border-indigo-500/25",
                    glowBar: "from-indigo-400 via-cyan-400 to-indigo-400",
                    activeRing: "border-indigo-400/70 dark:border-indigo-400/60 shadow-indigo-500/15",
                  },
                  {
                    value: "1B+",
                    label: t("adReach"),
                    icon: Globe,
                    span: "col-span-2 sm:col-span-3",
                    accentText: "text-teal-600 dark:text-teal-300",
                    iconBg: "bg-teal-500/10 dark:bg-teal-400/15 border-teal-500/25",
                    glowBar: "from-teal-400 via-emerald-400 to-cyan-400",
                    activeRing: "border-teal-400/70 dark:border-teal-400/60 shadow-teal-500/15",
                  },
                ].map((stat, idx) => {
                  const IconComponent = stat.icon
                  const isActive = activeStatIndex === idx

                  return (
                    <motion.div
                      key={stat.value}
                      initial={{ opacity: 0, y: 14, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.12 + idx * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onMouseEnter={() => setActiveStatIndex(idx)}
                      className={`${stat.span} group relative rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 transition-all duration-300 hover:-translate-y-0.5 cursor-default overflow-hidden bg-gradient-to-br from-slate-50/95 to-white dark:from-slate-900/95 dark:to-slate-950 border ${
                        isActive
                          ? `${stat.activeRing} shadow-md`
                          : "border-slate-200/80 dark:border-white/[0.08] hover:border-cyan-400/60"
                      }`}
                    >
                      {/* Hover & active spotlight sheen */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/[0.07] via-transparent to-emerald-500/[0.06] transition-opacity duration-500 ${
                          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                        }`}
                      />

                      <div className="relative flex items-start justify-between gap-1.5 sm:gap-2">
                        <div className="min-w-0 space-y-1">
                          <AnimatedCounter
                            value={stat.value}
                            className={
                              isActive
                                ? "text-slate-900 dark:text-white"
                                : "text-slate-900 dark:text-slate-100"
                            }
                          />
                          <p className="text-[11px] sm:text-xs font-medium text-slate-600 dark:text-slate-300 leading-tight break-words">
                            {stat.label}
                          </p>
                        </div>

                        <div
                          className={`flex h-6 w-6 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 ${stat.iconBg} ${
                            isActive ? "scale-110" : "group-hover:scale-110"
                          }`}
                        >
                          <IconComponent className={`h-3 w-3 sm:h-4 sm:w-4 ${stat.accentText}`} />
                        </div>
                      </div>

                      {/* Animated bottom energy accent line */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${stat.glowBar} transition-all duration-500 origin-left ${
                          isActive
                            ? "opacity-100 scale-x-100"
                            : "opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"
                        }`}
                      />
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
          
          {/* High-Quality Hero Showcase & Brand Visual */}
          <div 
            className="relative lg:ml-auto"
            style={{
              transform: `translate(${mousePosition.x * 6}px, ${mousePosition.y * 6}px)`,
              transition: "transform 0.4s ease-out",
            }}
          >
            <div 
              className="relative aspect-square w-full max-w-lg mx-auto min-h-[350px] sm:min-h-[440px] md:min-h-[480px]"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
            >
              {/* Clean Hero Showcase Carousel with Razor-Sharp Quality */}
              <HeroImageCarousel mousePosition={mousePosition} isHovering={isHovering} />
              
              {/* Revenue Growth Card - Premium Glassmorphism Accent */}
              <div 
                className="absolute -bottom-3 left-1 sm:-bottom-6 sm:-left-6 rounded-2xl p-3 sm:p-4 group hover:scale-105 transition-all duration-300 bg-white/95 dark:bg-slate-900/90 backdrop-blur-xl border border-white/90 dark:border-slate-700/80 shadow-2xl shadow-black/10 dark:shadow-cyan-500/10 pointer-events-none z-10"
                style={{
                  transform: `translate(${mousePosition.x * -8}px, ${mousePosition.y * -8}px)`,
                  transition: "transform 0.45s ease-out, scale 0.3s ease-out",
                }}
              >
                {/* Glass highlight */}
                <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/60 dark:from-white/10 to-transparent rounded-t-2xl pointer-events-none" />
                
                <div className="relative flex items-center gap-3">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/30 group-hover:shadow-cyan-500/50 transition-shadow">
                    <svg className="h-5 w-5 sm:h-6 sm:w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">{isEnglish ? "Revenue Growth" : "রেভিনিউ বৃদ্ধি"}</p>
                    <p className="text-xl sm:text-2xl font-black text-blue-600 dark:text-cyan-400">+247%</p>
                  </div>
                </div>
              </div>
              
              {/* Live Analytics Card */}
              <div 
                className="absolute top-8 -right-4 sm:top-10 sm:-right-6 rounded-xl p-2.5 sm:p-3 bg-white/95 dark:bg-slate-900/90 backdrop-blur-xl border border-white/80 dark:border-slate-700/80 shadow-lg pointer-events-none z-10 hidden sm:block"
                style={{
                  transform: `translate(${mousePosition.x * 12}px, ${mousePosition.y * 12}px)`,
                  transition: "transform 0.5s ease-out",
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-sm shadow-emerald-500/50" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{isEnglish ? "Live Analytics" : "লাইভ অ্যানালিটিক্স"}</span>
                </div>
              </div>
              
              {/* Additional floating metric */}
              <div 
                className="absolute bottom-16 right-1 sm:bottom-24 sm:-right-6 rounded-lg px-2.5 py-1.5 sm:px-3 sm:py-2 bg-white/95 dark:bg-slate-900/90 backdrop-blur-xl border border-white/70 dark:border-slate-700/80 shadow-md pointer-events-none z-10"
                style={{
                  transform: `translate(${mousePosition.x * 14}px, ${mousePosition.y * 14}px)`,
                  transition: "transform 0.55s ease-out",
                }}
              >
                <div className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">+18% ROI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Animation keyframes */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes heroBeamSweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        .hero-beam-sweep {
          animation: heroBeamSweep 4.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-beam-sweep {
            animation: none;
            transform: translateX(50%);
          }
        }
      `}</style>
    </section>
  )
}
