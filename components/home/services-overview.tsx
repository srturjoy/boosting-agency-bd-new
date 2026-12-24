"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Facebook, Search, Globe, Palette, Lightbulb, Video, Bot, TrendingUp, Code2, Workflow, Cpu, Target, ShoppingBag, BarChart3, Sparkles, ShieldCheck } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { ScrollReveal, fadeInUp, staggerContainer } from "@/components/ui/motion"

const services = [
  {
    title: "Facebook & Instagram Ads",
    titleBn: "ফেসবুক ও ইনস্টাগ্রাম বিজ্ঞাপন",
    description: "Meta Andromeda AI-driven full-funnel campaigns, broad targeting, creative variation, and retargeting.",
    descriptionBn: "মেটা অ্যান্ড্রোমিডা AI ক্যাম্পেইন, ব্রড টার্গেটিং, ক্রিয়েটিভ ভ্যারিয়েশন এবং ফুল-ফানেল রিটার্গেটিং।",
    icon: Facebook,
    href: "/services#social-ads",
  },
  {
    title: "Google & TikTok Ads",
    titleBn: "গুগল ও টিকটক বিজ্ঞাপন",
    description: "High-intent Google Search, PMax, Shopping, YouTube, and TikTok short-video conversion ads.",
    descriptionBn: "হাই-ইন্টেন্ট গুগল সার্চ, PMax, শপিং, ইউটিউব এবং টিকটক কনভার্সন বিজ্ঞাপন পরিচালনা।",
    icon: Search,
    href: "/services#google-ads",
  },
  {
    title: "SEO Services",
    titleBn: "এসইও সেবা",
    description: "Technical SEO audits, on-page structure, product schema, and local search ranking growth.",
    descriptionBn: "টেকনিক্যাল SEO অডিট, অন-পেজ অপটিমাইজেশন, প্রোডাক্ট স্কিমা এবং লোকাল সার্চ র‌্যাংকিং।",
    icon: TrendingUp,
    href: "/services#seo",
  },
  {
    title: "Web Design & CRO",
    titleBn: "ওয়েব ডিজাইন ও CRO",
    description: "Conversion-engineered landing pages and e-commerce stores built for speed, checkout trust, and higher CVR.",
    descriptionBn: "হাই-কনভার্টিং ল্যান্ডিং পেজ ও ই-কমার্স স্টোর—দ্রুত লোডিং, চেকআউট অপটিমাইজেশন ও CRO।",
    icon: Globe,
    href: "/services#web-design",
  },
  {
    title: "Creative Production & Testing",
    titleBn: "ক্রিয়েটিভ প্রোডাকশন ও টেস্টিং",
    description: "Static ads, UGC-style video creatives, hook & angle testing, copywriting, and creative analytics.",
    descriptionBn: "স্ট্যাটিক অ্যাড, UGC ভিডিও ক্রিয়েটিভ, হুক ও অ্যাঙ্গেল টেস্টিং, কপিরাইটিং এবং ক্রিয়েটিভ অ্যানালিটিক্স।",
    icon: Sparkles,
    href: "/services#creative-production",
  },
  {
    title: "COD, Courier & RTO Control",
    titleBn: "COD, কুরিয়ার ও RTO অপটিমাইজেশন",
    description: "COD order confirmation, fake order detection, courier comparison, delivery rate & RTO loss reduction.",
    descriptionBn: "COD অর্ডার যাচাই, ফেইক অর্ডার ডিটেকশন, কুরিয়ার ডেলিভারি অ্যানালিটিক্স ও রিটার্ন (RTO) কমানো।",
    icon: ShieldCheck,
    href: "/services#cod-courier-optimization",
  },
  {
    title: "Branding & Design",
    titleBn: "ব্র্যান্ডিং ও ডিজাইন",
    description: "Build a distinctive visual brand identity, packaging, and ad system that earns buyer trust.",
    descriptionBn: "আধুনিক লোগো, ব্র্যান্ড গাইডলাইন ও আকর্ষণীয় ভিজ্যুয়াল যা ক্রেতাদের আস্থা তৈরি করে।",
    icon: Palette,
    href: "/services#branding",
  },
  {
    title: "Digital Marketing Strategy",
    titleBn: "ডিজিটাল মার্কেটিং কৌশল",
    description: "Full-funnel customer acquisition, retention roadmaps, unit economics, and multi-channel scaling plans.",
    descriptionBn: "ফুল-ফানেল কাস্টমার অ্যাকুইজিশন, রিটেনশন স্ট্র্যাটেজি এবং মাল্টি-চ্যানেল গ্রোথ রোডম্যাপ।",
    icon: Lightbulb,
    href: "/services#strategy",
  },
  {
    title: "Content & Video Production",
    titleBn: "কন্টেন্ট ও ভিডিও প্রোডাকশন",
    description: "Product-focused reels, explainers, motion graphics, and conversion storytelling for social & ads.",
    descriptionBn: "প্রোডাক্ট রিলস, এক্সপ্লেইনার ভিডিও, মোশন গ্রাফিক্স ও কনভার্সন-কেন্দ্রিক ব্র্যান্ড কন্টেন্ট।",
    icon: Video,
    href: "/services#content",
  },
  {
    title: "AI & WhatsApp Automation",
    titleBn: "এআই ও হোয়াটসঅ্যাপ অটোমেশন",
    description: "WhatsApp Business automation, abandoned cart recovery, automated follow-ups, and AI customer support.",
    descriptionBn: "হোয়াটসঅ্যাপ বিজনেস অটোমেশন, অ্যাবান্ডন্ড কার্ট রিকভারি, অটো ফলো-আপ এবং AI সাপোর্ট।",
    icon: Bot,
    href: "/services#ai-automation",
  },
  {
    title: "Web App & Software Development",
    titleBn: "ওয়েব অ্যাপ ও সফটওয়্যার ডেভেলপমেন্ট",
    description: "Custom SaaS platforms, dashboards, and high-speed full-stack web applications.",
    descriptionBn: "কাস্টম SaaS প্ল্যাটফর্ম, ড্যাশবোর্ড এবং দ্রুতগতির ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন তৈরি।",
    icon: Code2,
    href: "/services#web-app",
  },
  {
    title: "Business Process Automation",
    titleBn: "বিজনেস প্রসেস অটোমেশন",
    description: "Connect CRM, segmentation, order confirmation workflows, and automated performance reporting.",
    descriptionBn: "CRM, কাস্টমার সেগমেন্টেশন, অর্ডার কনফার্মেশন এবং অটোমেটেড রিপোর্টিং ওয়ার্কফ্লো।",
    icon: Workflow,
    href: "/services#automation",
  },
  {
    title: "AI Agent Build",
    titleBn: "এআই এজেন্ট বিল্ড",
    description: "Autonomous AI sales & lead qualification agents fluent in Bangla, English, and Banglish.",
    descriptionBn: "বাংলা, ইংরেজি ও বাংলিশে দক্ষ স্বয়ংক্রিয় AI সেলস, অর্ডার ও লিড যাচাই এজেন্ট।",
    icon: Cpu,
    href: "/services#ai-agent",
  },
  {
    title: "Lead Generation Campaigns",
    titleBn: "লিড জেনারেশন ক্যাম্পেইন",
    description: "High-intent B2B and B2C lead funnels across Meta Forms, Google Search, and landing pages.",
    descriptionBn: "মেটা ফর্ম, গুগল সার্চ ও ল্যান্ডিং পেজের মাধ্যমে মানসম্মত B2B ও B2C লিড জেনারেশন।",
    icon: Target,
    href: "/services#lead-gen",
  },
  {
    title: "E-commerce Ads Scaling",
    titleBn: "ই-কমার্স অ্যাডস স্কেলিং",
    description: "Advantage+ Shopping, dynamic catalogs, CPA/ROAS optimization, and customer retention scaling.",
    descriptionBn: "Advantage+ শপিং, ডাইনামিক ক্যাটালগ, CPA/ROAS অপটিমাইজেশন ও রিটেনশন স্কেলিং।",
    icon: ShoppingBag,
    href: "/services#ecom-ads",
  },
  {
    title: "Tracking & Profit BI",
    titleBn: "ট্র্যাকিং ও প্রফিট BI",
    description: "Server-side Meta CAPI, sGTM, GA4 attribution, net profit tracking, LTV & e-commerce profit calculator.",
    descriptionBn: "সার্ভার-সাইড CAPI, sGTM, GA4 অ্যাট্রিবিউশন, নেট প্রফিট, LTV এবং ই-কমার্স প্রফিট ক্যালকুলেটর।",
    icon: BarChart3,
    href: "/services#profit-bi",
  },
]

export function ServicesOverview() {
  const { language, t } = useLanguage()
  const isEnglish = language === "en"

  return (
    <section className="py-14 lg:py-20 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide">{t("ourServices")}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            {t("servicesTitle")}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {t("servicesDescription")}
          </p>
        </ScrollReveal>
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="mt-16 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={fadeInUp}
              custom={index}
            >
              <Card className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border-border/70 hover:border-cyan-500/60 transition-all duration-500 card-3d h-full bg-card/95 backdrop-blur-sm hover:shadow-2xl hover:shadow-cyan-500/15 flex flex-col justify-between">
                {/* 3D luminous border rim on hover */}
                <div className="absolute inset-0 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-cyan-500/15 via-transparent to-blue-500/10" />
                
                {/* Glow effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute -top-10 -right-10 w-28 sm:w-36 h-28 sm:h-36 bg-cyan-500/20 rounded-full blur-2xl" />
                </div>
                
                <CardHeader className="relative p-3.5 sm:p-6 pb-2 sm:pb-3">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl gradient-primary text-white mb-3 sm:mb-4 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all duration-300">
                    <service.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <CardTitle className="text-xs sm:text-base lg:text-lg font-bold tracking-tight text-foreground line-clamp-2 leading-tight">
                    {isEnglish ? service.title : service.titleBn}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative p-3.5 sm:p-6 pt-0 sm:pt-0 flex flex-col justify-between flex-1">
                  <CardDescription className="text-[11px] sm:text-xs lg:text-sm text-muted-foreground dark:text-slate-300 leading-snug sm:leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {isEnglish ? service.description : service.descriptionBn}
                  </CardDescription>
                  <Link 
                    href={service.href}
                    className="mt-3 sm:mt-4 inline-flex items-center text-[11px] sm:text-xs lg:text-sm font-semibold text-primary dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 transition-colors group/link"
                  >
                    {t("learnMore")}
                    <ArrowRight className="ml-1 h-3 w-3 sm:h-3.5 sm:w-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
        <ScrollReveal className="mt-12 text-center" delay={0.3}>
          <Button asChild size="lg" variant="outline" className="group hover:shadow-lg transition-all duration-300">
            <Link href="/services">
              {t("viewAllServices")}
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}
