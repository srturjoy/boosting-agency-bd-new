"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Search,
  Globe,
  Palette,
  Lightbulb,
  Video,
  Bot,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Code2,
  Workflow,
  Cpu,
  Target,
  ShoppingBag,
  BarChart3,
  ShieldCheck,
  PieChart,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { ScrollReveal, fadeInUp, slideInLeft, slideInRight, staggerContainer } from "@/components/ui/motion"
import { SERVICES_CATALOG, type ServiceCatalogItem } from "@/data/services-catalog"
import { EcommerceProfitCalculator } from "@/components/services/ecommerce-profit-calculator"

function renderServiceIcon(iconKey: ServiceCatalogItem["iconKey"]) {
  if (iconKey === "social-ads") {
    return (
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#1877F2] via-[#E1306C] to-[#F77737] text-white shrink-0 shadow-lg hover:scale-110 transition-transform duration-300">
        <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill="white" fillOpacity="0.2" />
          <path d="M16 8H14C13.45 8 13 8.45 13 9V10H16L15.5 13H13V20H10V13H8V10H10V8.5C10 6.57 11.57 5 13.5 5H16V8Z" fill="white" />
          <circle cx="17" cy="7" r="3" fill="white" fillOpacity="0.3" />
          <path d="M17 5.5V8.5M15.5 7H18.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    )
  }

  const iconMap = {
    "google-ads": Search,
    seo: TrendingUp,
    "web-design": Globe,
    strategy: Lightbulb,
    branding: Palette,
    content: Video,
    "ai-automation": Bot,
    "web-app": Code2,
    automation: Workflow,
    "ai-agent": Cpu,
    "lead-gen": Target,
    "ecom-ads": ShoppingBag,
    analytics: BarChart3,
    "creative-production": Sparkles,
    "cod-courier": ShieldCheck,
    "profit-bi": PieChart,
  } as const

  const Icon = iconMap[iconKey]
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-primary text-primary-foreground shrink-0 hover:scale-110 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300">
      <Icon className="h-6 w-6" />
    </div>
  )
}

export default function ServicesPage() {
  const { language, t } = useLanguage()
  const isEnglish = language === "en"

  const quickJumpLinks = [
    { href: "#social-ads", label: isEnglish ? "Meta Andromeda Ads" : "মেটা অ্যান্ড্রোমিডা" },
    { href: "#google-ads", label: isEnglish ? "Google & TikTok Ads" : "গুগল ও টিকটক অ্যাডস" },
    { href: "#creative-production", label: isEnglish ? "Creative & UGC" : "ক্রিয়েটিভ ও UGC" },
    { href: "#cod-courier-optimization", label: isEnglish ? "COD & Courier CRO" : "COD ও কুরিয়ার CRO" },
    { href: "#profit-bi", label: isEnglish ? "Profit BI & Calculator" : "প্রফিট BI ও ক্যালকুলেটর" },
    { href: "#ai-automation", label: isEnglish ? "AI & WhatsApp Automation" : "AI ও হোয়াটসঅ্যাপ অটোমেশন" },
    { href: "#analytics", label: isEnglish ? "Server-Side CAPI & sGTM" : "সার্ভার-সাইড CAPI" },
    { href: "#web-design", label: isEnglish ? "Web & Landing CRO" : "ওয়েব ও ল্যান্ডিং CRO" },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-14 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-5" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide">{t("ourServicesPage")}</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              {t("comprehensiveDigital")}{" "}
              <span className="text-gradient">{t("digitalMarketing")}</span> {t("solutions")}
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              {t("servicesPageDescription")}
            </p>

            {/* Quick Capability Jump Bar */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              {quickJumpLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border border-border/80 bg-card/80 text-foreground hover:border-primary/60 hover:text-primary transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Premium Dedicated Service Website CTA Banner */}
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10"
            >
              <a
                href="https://service.boostingagencyofficial.site"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  isEnglish
                    ? "Explore All Our Digital Marketing Services on our dedicated service website (opens in a new tab)"
                    : "আমাদের ডেডিকেটেড সার্ভিস ওয়েবসাইটে সব ডিজিটাল মার্কেটিং সেবা দেখুন (নতুন ট্যাবে খুলবে)"
                }
                className="group relative block overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-card via-card to-primary/5 p-6 sm:p-8 text-left shadow-lg shadow-primary/5 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/15 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-primary/10 blur-2xl group-hover:bg-primary/20 transition-all duration-500" />
                <div className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-cyan-400/10 blur-2xl group-hover:bg-cyan-400/20 transition-all duration-500" />

                <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wide">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{isEnglish ? "Complete Service Catalog" : "সম্পূর্ণ সার্ভিস ক্যাটালগ"}</span>
                    </p>

                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors duration-200">
                      {isEnglish
                        ? "Explore All Our Digital Marketing Services"
                        : "আমাদের সকল ডিজিটাল মার্কেটিং সেবা এক্সপ্লোর করুন"}
                    </h2>

                    <p className="text-sm sm:text-base text-muted-foreground dark:text-slate-300 leading-relaxed">
                      {isEnglish
                        ? "Discover our complete range of e-commerce growth, performance advertising, tracking, CRO, and automation solutions."
                        : "আমাদের সম্পূর্ণ ই-কমার্স গ্রোথ, পারফরম্যান্স বিজ্ঞাপন, ট্র্যাকিং, CRO এবং অটোমেশন সলিউশনসমূহ বিস্তারিত জানুন।"}
                    </p>
                  </div>

                  <div className="shrink-0 flex items-center">
                    <span className="inline-flex items-center justify-center gap-2 rounded-xl gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 group-hover:shadow-lg group-hover:shadow-primary/40 group-hover:scale-[1.03] transition-all duration-200 whitespace-nowrap">
                      <span>{isEnglish ? "Explore All Services" : "সকল সেবা এক্সপ্লোর করুন"}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      <ExternalLink className="h-3.5 w-3.5 opacity-70 group-hover:opacity-100 transition-opacity" />
                    </span>
                  </div>
                </div>
              </a>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="space-y-20 lg:space-y-24">
            {SERVICES_CATALOG.map((service, index) => {
              const title = isEnglish ? service.title : service.titleBn
              const category = isEnglish ? service.category : service.categoryBn
              const description = isEnglish ? service.description : service.descriptionBn
              const benefits = isEnglish ? service.benefits : service.benefitsBn
              const features = isEnglish ? service.features : service.featuresBn
              const m = service.methodology

              const sevenDimensions = [
                {
                  label: isEnglish ? "01. What It Is" : "০১. সেবাটি কী",
                  value: isEnglish ? m.whatIsIt : m.whatIsItBn,
                },
                {
                  label: isEnglish ? "02. Why E-Commerce Needs It" : "০২. কেন এটি প্রয়োজন",
                  value: isEnglish ? m.whyNeeded : m.whyNeededBn,
                },
                {
                  label: isEnglish ? "03. How We Execute" : "০৩. আমাদের কাজের পদ্ধতি",
                  value: isEnglish ? m.howWeExecute : m.howWeExecuteBn,
                },
                {
                  label: isEnglish ? "04. Tools & Technology" : "০৪. ব্যবহৃত টুলস ও প্রযুক্তি",
                  value: isEnglish ? m.tools : m.toolsBn,
                },
                {
                  label: isEnglish ? "05. Optimization & Monitoring" : "০৫. অপটিমাইজেশন ও মনিটরিং",
                  value: isEnglish ? m.optimizationProcess : m.optimizationProcessBn,
                },
                {
                  label: isEnglish ? "06. Key Business KPIs" : "০৬. মূল ব্যবসায়িক KPI",
                  value: isEnglish ? m.kpis : m.kpisBn,
                },
                {
                  label: isEnglish ? "07. Expected Business Impact" : "০৭. প্রত্যাশিত ব্যবসায়িক প্রভাব",
                  value: isEnglish ? m.expectedImpact : m.expectedImpactBn,
                },
              ]

              return (
                <div
                  key={service.id}
                  id={service.id}
                  itemScope
                  itemType="https://schema.org/Service"
                  className="scroll-mt-24"
                >
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.05 }}
                    variants={staggerContainer}
                    className={`grid grid-cols-1 gap-10 lg:gap-12 lg:grid-cols-2 items-center ${
                      index % 2 === 1 ? "lg:flex-row-reverse" : ""
                    }`}
                  >
                    <motion.div
                      className={index % 2 === 1 ? "lg:order-2" : ""}
                      variants={index % 2 === 0 ? slideInLeft : slideInRight}
                    >
                      <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                        {category}
                      </p>
                      <div className="flex items-center gap-3 mb-4">
                        {renderServiceIcon(service.iconKey)}
                        <h2 itemProp="name" className="text-2xl sm:text-3xl font-bold text-foreground">
                          {title}
                        </h2>
                      </div>
                      <p itemProp="description" className="text-base sm:text-lg text-muted-foreground dark:text-slate-300 leading-relaxed mb-5">
                        {description}
                      </p>
                      <p className="text-sm sm:text-base text-foreground dark:text-slate-100 font-medium mb-6 leading-relaxed">
                        {benefits}
                      </p>
                      <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8"
                      >
                        {features.map((feature) => (
                          <motion.div
                            key={feature}
                            variants={fadeInUp}
                            className="flex items-center gap-2 group"
                          >
                            <CheckCircle2 className="h-5 w-5 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                            <span className="text-sm text-slate-700 dark:text-slate-200 font-medium">{feature}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                      <Button asChild className="gradient-primary text-primary-foreground btn-get-started group">
                        <Link href="/contact">
                          {t("getStarted")}
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </motion.div>

                    <motion.div
                      className={index % 2 === 1 ? "lg:order-1" : ""}
                      variants={index % 2 === 0 ? slideInRight : slideInLeft}
                    >
                      <motion.div
                        className="relative aspect-[16/10] overflow-hidden rounded-3xl group border border-border/40"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
                      >
                        <Image
                          src={service.image}
                          alt={`${title} — Boosting Agency BD`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          loading={index === 0 ? "eager" : "lazy"}
                          decoding="async"
                          referrerPolicy="no-referrer"
                          itemProp="image"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </motion.div>
                    </motion.div>
                  </motion.div>

                  {/* Structured 7-Dimension Methodology Panel */}
                  <div className="mt-8 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-sm p-5 sm:p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
                      {sevenDimensions.map((dim, dIdx) => (
                        <div
                          key={dim.label}
                          className={`space-y-1 ${
                            dIdx === sevenDimensions.length - 1 ? "md:col-span-2 lg:col-span-3 pt-3 border-t border-border/50" : ""
                          }`}
                        >
                          <h3 className="text-xs sm:text-sm font-bold text-primary">
                            {dim.label}
                          </h3>
                          <p className="text-xs sm:text-sm text-muted-foreground dark:text-slate-300 leading-relaxed">
                            {dim.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive E-Commerce Profit & COD Calculator inside Profit BI */}
                  {service.hasCalculator && <EcommerceProfitCalculator />}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 lg:py-20 gradient-primary relative overflow-hidden">
        <motion.div
          className="absolute -top-20 -left-20 w-60 h-60 bg-white/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-20 -right-20 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              {t("readyToBoost")}
            </h2>
            <p className="mt-4 text-lg text-white/95 font-medium leading-relaxed">
              {t("ctaDescription")}
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 hover:shadow-xl hover:shadow-white/20 group transition-all duration-300">
                <Link href="/contact">
                  {t("getFreeConsultation")}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
