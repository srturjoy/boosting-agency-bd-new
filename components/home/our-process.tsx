"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  SearchCheck,
  Compass,
  Rocket,
  Sliders,
  BarChart3,
  ArrowRight,
  MessageCircle,
  Layers,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { ScrollReveal, fadeInUp, staggerContainer } from "@/components/ui/motion"

const processSteps = [
  {
    number: "01",
    title: "Growth Audit & Unit Economics",
    titleBn: "গ্রোথ অডিট ও প্রফিট বিশ্লেষণ",
    description:
      "We audit your store funnel, product margins, COGS, courier RTO rates, and historical ad accounts to establish break-even ROAS and real scaling targets.",
    descriptionBn:
      "আমরা আপনার স্টোর ফানেল, প্রোডাক্ট মার্জিন, কুরিয়ার রিটার্ন হার এবং পূর্বের অ্যাড ডেটা বিশ্লেষণ করে ব্রেক-ইভেন ROAS ও গ্রোথ লক্ষ্য নির্ধারণ করি।",
    icon: SearchCheck,
    linkHref: "/services#profit-bi",
    linkLabel: "Profit & BI Audit",
    linkLabelBn: "প্রফিট ও BI অডিট",
  },
  {
    number: "02",
    title: "Creative, Funnel & CRO Roadmap",
    titleBn: "ক্রিয়েটিভ, ফানেল ও CRO রোডম্যাপ",
    description:
      "We build a full-funnel strategy combining Meta Andromeda, Google & TikTok Ads, UGC/static creative hooks, landing page CRO, and retention flows.",
    descriptionBn:
      "মেটা অ্যান্ড্রোমিডা, গুগল ও টিকটক অ্যাডস, UGC ক্রিয়েটিভ হুক, ল্যান্ডিং পেজ CRO এবং রিটেনশন ফ্লো সমন্বয়ে পূর্ণাঙ্গ রোডম্যাপ তৈরি করা হয়।",
    icon: Compass,
    linkHref: "/services#creative-production",
    linkLabel: "Creative Framework",
    linkLabelBn: "ক্রিয়েটিভ ফ্রেমওয়ার্ক",
  },
  {
    number: "03",
    title: "Server Tracking & Campaign Launch",
    titleBn: "সার্ভার ট্র্যাকিং ও ক্যাম্পেইন লঞ্চ",
    description:
      "We configure Meta Pixel + CAPI, sGTM, GA4, WhatsApp/cart recovery automation, and launch structured broad & retargeting ad architectures.",
    descriptionBn:
      "সার্ভার-সাইড CAPI, sGTM, GA4, হোয়াটসঅ্যাপ ও কার্ট রিকভারি অটোমেশন সেটআপ করে ব্রড ও রিটার্গেটিং ক্যাম্পেইন চালু করা হয়।",
    icon: Rocket,
    linkHref: "/services#analytics",
    linkLabel: "Tracking & Launch",
    linkLabelBn: "ট্র্যাকিং ও লঞ্চ",
  },
  {
    number: "04",
    title: "Creative Testing & COD Control",
    titleBn: "ক্রিয়েটিভ টেস্টিং ও COD নিয়ন্ত্রণ",
    description:
      "We run weekly hook/angle creative iterations alongside CRO checkout tweaks, fake-order screening, COD confirmation, and courier performance tuning.",
    descriptionBn:
      "সাপ্তাহিক ক্রিয়েটিভ হুক টেস্টিংয়ের পাশাপাশি চেকআউট CRO, ফেইক অর্ডার প্রতিরোধ, COD কনফার্মেশন এবং কুরিয়ার ডেলিভারি রেট উন্নত করা হয়।",
    icon: Sliders,
    linkHref: "/services#cod-courier-optimization",
    linkLabel: "COD & Courier Systems",
    linkLabelBn: "COD ও কুরিয়ার সিস্টেম",
  },
  {
    number: "05",
    title: "Net Profit & LTV Scaling",
    titleBn: "নেট প্রফিট ও LTV স্কেলিং",
    description:
      "You get transparent reporting across ad spend, ROAS, CPA, courier/return costs, LTV, and net profit—guiding disciplined budget scaling.",
    descriptionBn:
      "অ্যাড স্পেন্ড, ROAS, CPA, কুরিয়ার ও রিটার্ন খরচ, LTV এবং প্রকৃত নেট প্রফিটের স্বচ্ছ রিপোর্টের ভিত্তিতে নিরাপদ বাজেট স্কেলিং করা হয়।",
    icon: BarChart3,
    linkHref: "/portfolio",
    linkLabel: "See Real Campaign Data",
    linkLabelBn: "ক্যাম্পেইন ডেটা দেখুন",
  },
]

export function OurProcess() {
  const { language } = useLanguage()
  const isEnglish = language === "en"

  return (
    <section id="our-process" className="py-10 sm:py-14 lg:py-20 bg-secondary/30 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-[11px] sm:text-xs font-semibold mb-2.5 sm:mb-3 border border-cyan-500/20">
            <Layers className="h-3.5 w-3.5" />
            <span>{isEnglish ? "Our Process" : "আমাদের কাজের প্রক্রিয়া"}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground text-balance leading-tight">
            {isEnglish
              ? "How We Plan, Execute & Optimize Your Campaigns"
              : "যেভাবে আমরা আপনার মার্কেটিং ক্যাম্পেইন পরিকল্পনা ও পরিচালনা করি"}
          </h2>

          <p className="mt-2.5 sm:mt-4 text-xs sm:text-lg text-muted-foreground leading-relaxed">
            {isEnglish
              ? "A structured, transparent five-step workflow designed to align your marketing investment with measurable business objectives."
              : "আপনার ব্যবসার লক্ষ্যমাত্রার সাথে সামঞ্জস্য রেখে স্বচ্ছ ও সুশৃঙ্খল ৫-ধাপের কর্মপদ্ধতি।"}
          </p>
        </ScrollReveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="mt-7 sm:mt-12 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-5"
        >
          {processSteps.map((step) => (
            <motion.div key={step.number} variants={fadeInUp} className="h-full">
              <Card className="group h-full rounded-xl sm:rounded-3xl border border-border/70 hover:border-cyan-500/60 bg-card/95 backdrop-blur-sm card-3d hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 flex flex-col justify-between overflow-hidden">
                <CardContent className="p-3 sm:p-6 flex flex-col h-full justify-between gap-2.5 sm:gap-4">
                  <div className="space-y-2 sm:space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 tabular-nums">
                        {step.number}
                      </span>
                      <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl gradient-primary text-white shadow-sm group-hover:scale-105 transition-transform duration-300">
                        <step.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                    </div>

                    <h3 className="text-xs sm:text-base font-bold text-foreground group-hover:text-cyan-500 transition-colors leading-snug line-clamp-2">
                      {step.number} — {isEnglish ? step.title : step.titleBn}
                    </h3>

                    <p className="text-[11px] sm:text-sm text-muted-foreground dark:text-slate-300 leading-snug sm:leading-relaxed line-clamp-3 sm:line-clamp-none">
                      {isEnglish ? step.description : step.descriptionBn}
                    </p>
                  </div>

                  <div className="pt-2 sm:pt-3 border-t border-border/60">
                    <Link
                      href={step.linkHref}
                      className="inline-flex items-center justify-between w-full text-[10px] sm:text-xs font-semibold text-primary dark:text-cyan-400 hover:text-cyan-500 transition-colors group/link"
                    >
                      <span className="truncate">{isEnglish ? step.linkLabel : step.linkLabelBn}</span>
                      <ArrowRight className="ml-1 h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <ScrollReveal className="mt-7 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-4">
          <Button asChild size="lg" className="gradient-primary text-white rounded-xl sm:rounded-2xl shadow-md shadow-cyan-500/20 text-xs sm:text-sm h-10 sm:h-11">
            <Link href="/contact">
              <span>{isEnglish ? "Request a Free Strategy Consultation" : "ফ্রি স্ট্র্যাটেজি কনসালটেশন নিন"}</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-xl sm:rounded-2xl border-border hover:bg-secondary text-xs sm:text-sm h-10 sm:h-11">
            <a
              href="https://wa.me/8801518961899"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-4 w-4 text-emerald-500" />
              <span>{isEnglish ? "Discuss on WhatsApp" : "হোয়াটসঅ্যাপে আলোচনা করুন"}</span>
            </a>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}
