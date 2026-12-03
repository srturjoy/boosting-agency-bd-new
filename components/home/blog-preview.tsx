"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, Clock } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { ScrollReveal, fadeInUp, staggerContainer } from "@/components/ui/motion"

const posts = [
  {
    title: "Meta Ads AI Update 2026: Smarter Audience Targeting and Creative Optimization",
    titleBn: "মেটা অ্যাডস এআই আপডেট ২০২৬: স্মার্ট অডিয়েন্স টার্গেটিং ও ক্রিয়েটিভ অপ্টিমাইজেশন",
    excerpt: "Meta unveiled new AI-driven advertising capabilities at Advertising Week New York 2026 for smarter audience discovery and creative workflows.",
    excerptBn: "অ্যাডভারটাইজিং উইক নিউ ইয়র্ক ২০২৬-এ মেটা স্মার্ট অডিয়েন্স ডিসকভারি ও ক্রিয়েটিভ ওয়ার্কফ্লোর জন্য নতুন এআই ফিচার প্রকাশ করেছে।",
    image: "/images/blog/meta-ads-ai-2026.webp",
    date: "Oct 6, 2026",
    dateBn: "৬ অক্টোবর, ২০২৬",
    readTime: "9 min read",
    readTimeBn: "৯ মিনিট পড়ুন",
    category: "Paid Advertising",
    categoryBn: "পেইড বিজ্ঞাপন",
    href: "/blog/meta-ads-ai-update-2026-smarter-audience-targeting-creative-optimization",
  },
  {
    title: "Google Ads October 2026 Update: Turn Existing Social Content into YouTube Ads",
    titleBn: "গুগল অ্যাডস অক্টোবর ২০২৬ আপডেট: সোশ্যাল মিডিয়া কন্টেন্ট থেকে ইউটিউব বিজ্ঞাপন",
    excerpt: "Google Ads released guidance and AI-assisted workflows for turning vertical social videos into high-performing YouTube and Shorts campaigns.",
    excerptBn: "বিদ্যমান সোশ্যাল মিডিয়া ভিডিও থেকে ইউটিউব ও শর্টস বিজ্ঞাপন তৈরির নতুন গাইডলাইন ও এআই টুল সম্পর্কে জানুন।",
    image: "/images/blog/google-ads-youtube-2026.webp",
    date: "Oct 1, 2026",
    dateBn: "১ অক্টোবর, ২০২৬",
    readTime: "8 min read",
    readTimeBn: "৮ মিনিট পড়ুন",
    category: "Paid Advertising",
    categoryBn: "পেইড বিজ্ঞাপন",
    href: "/blog/google-ads-october-2026-update-turn-social-content-into-youtube-ads",
  },
  {
    title: "Google Demand Gen Update September 2026: YouTube Shorts & Gmail Journeys",
    titleBn: "গুগল ডিমান্ড জেন সেপ্টেম্বর ২০২৬ আপডেট: ইউটিউব শর্টস, জিমেইল ও কাস্টমার জার্নি",
    excerpt: "Understand Google's September 2026 Demand Gen drop introducing one-click mobile landing page experiences on YouTube Shorts and Gmail.",
    excerptBn: "ইউটিউব শর্টস ও জিমেইলের দ্রুত ওয়ান-ক্লিক ল্যান্ডিং পেজ অভিজ্ঞতা নিয়ে গুগলের ডিমান্ড জেন আপডেট বিশ্লেষণ।",
    image: "/images/blog/demand-gen-seo.webp",
    date: "Sep 24, 2026",
    dateBn: "২৪ সেপ্টেম্বর, ২০২৬",
    readTime: "8 min read",
    readTimeBn: "৮ মিনিট পড়ুন",
    category: "Paid Advertising",
    categoryBn: "পেইড বিজ্ঞাপন",
    href: "/blog/google-demand-gen-update-september-2026-youtube-shorts-gmail",
  },
]

export function BlogPreview() {
  const { language } = useLanguage()
  const isEnglish = language === "en"

  return (
    <section className="py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-semibold text-primary uppercase tracking-wide">
              {isEnglish ? "From Our Blog" : "আমাদের ব্লগ থেকে"}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              {isEnglish ? "Latest Marketing Insights" : "সর্বশেষ মার্কেটিং ইনসাইট"}
            </h2>
          </div>
          <Button asChild variant="outline" className="group hover:shadow-lg transition-all duration-300">
            <Link href="/blog">
              {isEnglish ? "View All Articles" : "সব আর্টিকেল দেখুন"}
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </ScrollReveal>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8"
        >
          {posts.map((post, index) => (
            <motion.div key={post.title} variants={fadeInUp}>
              <Link
                href={post.href}
                className="group flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-border/70 hover:border-cyan-500/60 transition-all duration-500 card-3d hover:shadow-2xl hover:shadow-cyan-500/15 h-full bg-card"
              >
                {/* Glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0">
                  <div className="absolute -top-10 -right-10 w-28 sm:w-36 h-28 sm:h-36 bg-cyan-500/20 rounded-full blur-2xl" />
                </div>
                <div className="aspect-[3/2] overflow-hidden relative rounded-t-2xl sm:rounded-t-3xl">
                  <Image
                    src={post.image}
                    alt={isEnglish ? post.title : post.titleBn}
                    width={600}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-300" />
                </div>
                <div className="flex flex-1 flex-col p-3.5 sm:p-5 lg:p-6 relative justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-3 text-[11px] sm:text-xs text-muted-foreground mb-2 sm:mb-3">
                      <span className="inline-flex items-center rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                        {isEnglish ? post.category : post.categoryBn}
                      </span>
                      <span className="hidden sm:inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        {isEnglish ? post.date : post.dateBn}
                      </span>
                    </div>
                    <h3 className="text-xs sm:text-base lg:text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-2 leading-tight">
                      {isEnglish ? post.title : post.titleBn}
                    </h3>
                    <p className="mt-1.5 sm:mt-2 text-muted-foreground dark:text-slate-300 text-[11px] sm:text-xs lg:text-sm leading-snug sm:leading-relaxed line-clamp-2 flex-1">
                      {isEnglish ? post.excerpt : post.excerptBn}
                    </p>
                  </div>
                  <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-border/50 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-[10px] sm:text-xs text-muted-foreground dark:text-slate-300 font-medium">
                      <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-cyan-500" />
                      {isEnglish ? post.readTime : post.readTimeBn}
                    </span>
                    <span className="text-[11px] sm:text-xs lg:text-sm font-semibold text-primary dark:text-cyan-400 flex items-center gap-0.5 group-hover:gap-1.5 transition-all">
                      {isEnglish ? "Read" : "পড়ুন"}
                      <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
