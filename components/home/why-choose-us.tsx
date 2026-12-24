"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  CheckCircle2,
  Target,
  Compass,
  BarChart3,
  Layers,
  Activity,
  MessageSquare,
  ArrowRight,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { ScrollReveal, fadeInUp, slideInLeft, slideInRight, staggerContainer } from "@/components/ui/motion"

const features = [
  {
    name: "Meta Andromeda & Multi-Channel Ads",
    nameBn: "মেটা অ্যান্ড্রোমিডা ও মাল্টি-চ্যানেল অ্যাডস",
    description: "AI-driven Meta Ads, Google Ads, and TikTok scaling structured for full-funnel conversion efficiency.",
    descriptionBn: "ফুল-ফানেল কনভার্সনের জন্য AI-চালিত মেটা অ্যাডস, গুগল অ্যাডস এবং টিকটক বিজ্ঞাপন পরিচালনা।",
    icon: Target,
  },
  {
    name: "Creative Production & Testing",
    nameBn: "ক্রিয়েটিভ প্রোডাকশন ও টেস্টিং",
    description: "Structured hook, angle, static, and UGC video testing systems to lower CPA and beat ad fatigue.",
    descriptionBn: "CPA কমাতে এবং অ্যাড ফ্যাটিগ দূর করতে হুক, অ্যাঙ্গেল, স্ট্যাটিক ও UGC ভিডিও টেস্টিং ফ্রেমওয়ার্ক।",
    icon: Compass,
  },
  {
    name: "COD, Courier & CRO Optimization",
    nameBn: "COD, কুরিয়ার ও CRO অপটিমাইজেশন",
    description: "Landing page CRO, fake-order screening, COD confirmation, and courier RTO return reduction.",
    descriptionBn: "ল্যান্ডিং পেজ CRO, ফেইক অর্ডার ডিটেকশন, COD যাচাই এবং কুরিয়ার রিটার্ন (RTO) কমানোর সিস্টেম।",
    icon: Layers,
  },
  {
    name: "Server-Side Attribution & Profit BI",
    nameBn: "সার্ভার-সাইড ট্র্যাকিং ও প্রফিট BI",
    description: "Meta CAPI, sGTM, GA4, product-level COGS, courier cost, LTV, and net profit reporting.",
    descriptionBn: "মেটা CAPI, sGTM, GA4 এবং পণ্যের খরচ, কুরিয়ার ফি, LTV ও প্রকৃত নেট প্রফিটের হিসাব।",
    icon: BarChart3,
  },
  {
    name: "AI & WhatsApp Marketing Automation",
    nameBn: "এআই ও হোয়াটসঅ্যাপ অটোমেশন",
    description: "Abandoned cart recovery, automated lead qualification, CRM segmentation, and AI support workflows.",
    descriptionBn: "অ্যাবান্ডন্ড কার্ট রিকভারি, অটো লিড যাচাই, CRM সেগমেন্টেশন ও AI কাস্টমার সাপোর্ট।",
    icon: Activity,
  },
  {
    name: "Direct & Responsive Communication",
    nameBn: "দ্রুত ও সরাসরি যোগাযোগ",
    description: "Direct support via WhatsApp, Signal, email (turjoy144@gmail.com), and regular strategy reviews.",
    descriptionBn: "হোয়াটসঅ্যাপ, সিগন্যাল, ইমেইল (turjoy144@gmail.com) এবং নিয়মিত গ্রোথ রিভিউ সাপোর্ট।",
    icon: MessageSquare,
  },
]

const benefits = [
  { en: "Net profit, ROAS & courier cost reporting", bn: "নেট প্রফিট, ROAS ও কুরিয়ার খরচের স্বচ্ছ হিসাব" },
  { en: "Creative testing & landing page CRO", bn: "ক্রিয়েটিভ টেস্টিং ও ল্যান্ডিং পেজ CRO" },
  { en: "COD verification & RTO return reduction", bn: "COD যাচাইকরণ ও রিটার্ন (RTO) কমানো" },
  { en: "Server-side CAPI, sGTM & GA4 tracking", bn: "সার্ভার-সাইড CAPI, sGTM ও GA4 ট্র্যাকিং" },
  { en: "No long-term lock-in contracts", bn: "কোনো দীর্ঘমেয়াদী চুক্তির বাধ্যবাধকতা নেই" },
  { en: "Dedicated growth & media buyer team", bn: "ডেডিকেটেড গ্রোথ ও মিডিয়া বায়ার টিম" },
]

export function WhyChooseUs() {
  const { language, t } = useLanguage()
  const isEnglish = language === "en"

  return (
    <section id="why-choose-us" className="py-14 lg:py-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 items-center">
          <ScrollReveal variants={slideInLeft}>
            <p className="text-sm font-semibold text-primary uppercase tracking-wide">{t("whyChooseUs")}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              {t("whyChooseUsTitle")}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {t("whyChooseUsDescription")}
            </p>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              variants={staggerContainer}
              className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-5"
            >
              {features.map((feature) => (
                <motion.div 
                  key={feature.name} 
                  variants={fadeInUp}
                  className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-2xl bg-card/85 backdrop-blur-sm border border-border/70 hover:border-cyan-500/50 card-3d group shadow-sm hover:shadow-xl hover:shadow-cyan-500/10"
                >
                  <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl gradient-primary text-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all duration-300">
                    <feature.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-base font-bold text-foreground leading-snug">
                      {isEnglish ? feature.name : feature.nameBn}
                    </h3>
                    <p className="mt-1 text-[11px] sm:text-sm text-muted-foreground dark:text-slate-300 leading-snug sm:leading-relaxed">
                      {isEnglish ? feature.description : feature.descriptionBn}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold">
              <Link
                href="/services"
                className="inline-flex items-center text-primary dark:text-cyan-400 hover:text-cyan-500 transition-colors"
              >
                <span>{isEnglish ? "Explore Our Services" : "আমাদের সেবাসমূহ দেখুন"}</span>
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
              <span className="text-border">•</span>
              <Link
                href="/portfolio"
                className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>{isEnglish ? "View Verified Campaign Portfolio" : "ক্যাম্পেইন পোর্টফোলিও দেখুন"}</span>
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
          
          <ScrollReveal variants={slideInRight} className="relative">
            <motion.div 
              className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/20 shadow-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
            >
              <Image
                src="/images/about/team-collaboration.webp"
                alt={isEnglish ? "Team collaboration in modern office" : "আধুনিক অফিসে টিম সহযোগিতা"}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
            </motion.div>
            {/* Benefits card - 3D Glass Surface */}
            <motion.div 
              initial={{ opacity: 0, y: 30, x: 20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
              className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-4 lg:-right-8 rounded-2xl sm:rounded-3xl glass-card-3d p-4 sm:p-6 max-w-[280px] sm:max-w-sm card-3d border border-white/80 dark:border-white/10 shadow-2xl"
            >
              <h4 className="font-bold text-sm sm:text-base text-foreground mb-3 sm:mb-4">{t("whatYouGet")}</h4>
              <ul className="space-y-2">
                {benefits.map((benefit, index) => (
                  <motion.li 
                    key={benefit.en} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    className="flex items-center gap-2 text-xs sm:text-sm text-foreground dark:text-slate-100 font-medium"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-500 shrink-0" />
                    {isEnglish ? benefit.en : benefit.bn}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
