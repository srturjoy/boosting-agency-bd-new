"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Target, Eye, Lightbulb, Users, Award, Building2, ExternalLink, CheckCircle2, Globe } from "lucide-react"
import { TeamCarousel } from "@/components/about/team-carousel"
import { FounderCeoSpotlight } from "@/components/about/founder-ceo-spotlight"
import { LeadershipNetworkContainer } from "@/components/about/leadership-network"
import { TEAM_MEMBERS } from "@/data/team"
import { useLanguage } from "@/lib/language-context"

export default function AboutPage() {
  const { language, t } = useLanguage()
  const isEnglish = language === "en"

  const values = [
    {
      title: t("innovation"),
      description: t("innovationDesc"),
      icon: Lightbulb,
    },
    {
      title: t("transparency"),
      description: t("transparencyDesc"),
      icon: Eye,
    },
    {
      title: t("excellence"),
      description: t("excellenceDesc"),
      icon: Award,
    },
    {
      title: t("collaboration"),
      description: t("collaborationDesc"),
      icon: Users,
    },
  ]

  const stats = [
    { value: isEnglish ? "5,000+" : "৫,০০০+", label: t("projectsCompleted") },
    { value: isEnglish ? "1,000+" : "১,০০০+", label: t("happyClientsLabel") },
    { value: isEnglish ? "6+" : "৬+", label: t("yearsExperience") },
    { value: isEnglish ? "1B+" : "1B+", label: t("adReach") },
    { value: isEnglish ? "$5M+" : "$5M+", label: t("adSpendManaged") },
  ]

  const aboutStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://boostingagencyofficial.site/#organization",
        "name": "Boosting Agency BD",
        "url": "https://boostingagencyofficial.site/",
        "logo": "https://boostingagencyofficial.site/logo.webp",
        "founder": {
          "@type": "Person",
          "@id": "https://turjoy.site/#person",
          "name": "Siddiqur Rahman",
          "givenName": "Siddiqur",
          "familyName": "Rahman",
          "additionalName": "Turjoy",
          "alternateName": [
            "Turjoy",
            "Siddiqur Rahman Turjoy",
            "Turjoy Siddiqur Rahman"
          ],
          "jobTitle": "Founder & CEO",
          "url": "https://boostingagencyofficial.site/team/siddiqur-rahman-turjoy",
          "image": {
            "@type": "ImageObject",
            "url": "https://boostingagencyofficial.site/images/team/siddiqur-rahman-turjoy.webp",
            "contentUrl": "https://boostingagencyofficial.site/images/team/siddiqur-rahman-turjoy.webp",
            "name": "Siddiqur Rahman Turjoy — Founder & CEO of Boosting Agency BD",
            "caption": "Siddiqur Rahman Turjoy, Founder & CEO of Boosting Agency BD"
          },
          "sameAs": [
            "https://turjoy.site/",
            "https://boostingagencyofficial.site/team/siddiqur-rahman-turjoy"
          ]
        },
        "employee": TEAM_MEMBERS.map((member) => {
          const profileUrl = `https://boostingagencyofficial.site/team/${member.id}`
          const imgPath = member.defaultImages[0]?.url || `/images/team/${member.id}.webp`
          const imageUrl = imgPath.startsWith("http") ? imgPath : `https://boostingagencyofficial.site${imgPath}`
          return {
            "@type": "Person",
            "@id": member.id === "siddiqur-rahman-turjoy" ? "https://turjoy.site/#person" : `${profileUrl}#person`,
            "name": member.name,
            "alternateName": [
              member.name.replace(/[\(\)]/g, "").trim(),
              ...(member.nameBn ? [member.nameBn] : [])
            ],
            "jobTitle": member.role,
            "url": profileUrl,
            "image": {
              "@type": "ImageObject",
              "@id": `${imageUrl}#primaryimage`,
              "url": imageUrl,
              "contentUrl": imageUrl,
              "name": `${member.name} — ${member.role} at Boosting Agency BD`,
              "caption": `${member.name}, ${member.role} at Boosting Agency BD`
            },
            "sameAs": [profileUrl]
          }
        })
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutStructuredData),
        }}
      />
      {/* Hero Section */}
      <section className="relative py-14 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-5" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide">{t("aboutUs")}</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              {t("weHelpBusinesses")}{" "}
              <span className="text-gradient">{t("growSucceed")}</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              {t("aboutDescription")}
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 lg:py-14 border-y border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-bold text-primary">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 items-center">
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-wide">{t("ourStory")}</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                {t("fromSmallTeam")}
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground dark:text-slate-300 leading-relaxed">
                <p>{t("aboutStoryP1")}</p>
                <p>{t("aboutStoryP2")}</p>
                <p>{t("aboutStoryP3")}</p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-3xl">
                <Image
                  src="/images/about/team-collaboration.webp"
                  alt={isEnglish ? "Boosting Agency BD team" : "বুস্টিং এজেন্সি বিডি টিম"}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sister Unit Showcase: Mahaa Digital IT */}
      <section className="py-14 lg:py-20 border-y border-border bg-secondary/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-3xl border border-cyan-500/30 bg-card p-6 sm:p-10 shadow-xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  <Building2 className="h-4 w-4" />
                  <span>
                    {isEnglish
                      ? "Sister Digital Marketing & IT Unit · Est. 2026"
                      : "সিস্টার ডিজিটাল মার্কেটিং ও আইটি ইউনিট · প্রতিষ্ঠিত ২০২৬"}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                  Mahaa Digital IT
                </h2>

                <p className="text-sm sm:text-base text-muted-foreground dark:text-slate-300 leading-relaxed">
                  {isEnglish
                    ? "Founded in 2026 as a dedicated unit of Boosting Agency BD under Siddiqur Rahman (Turjoy), Mahaa Digital IT expands our capabilities across 22 specialized Digital Marketing & IT services — combining Meta, Google & TikTok Ads with structured website packages (BDT 8,000 – 2,00,000+), custom software, AI video creation, and verified Meta infrastructure."
                    : "২০২৬ সালে সিদ্দিকুর রহমান (তুরজয়)-এর নেতৃত্বে বুস্টিং এজেন্সি বিডি-র একটি বিশেষায়িত ইউনিট হিসেবে প্রতিষ্ঠিত Mahaa Digital IT। এখানে মেটা, গুগল ও টিকটক অ্যাডসের পাশাপাশি ওয়েবসাইট মেকিং (৳৮,০০০ – ৳২,০০,০০০+), কাস্টম সফটওয়্যার ও আইটি সল্যুশন, এআই ভিডিও তৈরি, রিয়েল এস্টেট মার্কেটিং এবং ভেরিফায়েড বিজনেস ম্যানেজার সাপোর্টসহ ২২টি পূর্ণাঙ্গ সেবা প্রদান করা হয়।"}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Button
                    asChild
                    className="rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 hover:opacity-95 text-white font-bold shadow-lg shadow-cyan-500/20"
                  >
                    <a
                      href="https://mahaadigitalit.site/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2"
                    >
                      <Globe className="h-4 w-4" />
                      <span>{isEnglish ? "Visit Mahaa Digital IT" : "Mahaa Digital IT ভিজিট করুন"}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                  <span className="text-xs text-muted-foreground font-medium">
                    {isEnglish
                      ? "Mirpur, Dhaka-1216 · +880 1518 961899 · Sat–Thu 9 AM–6 PM (GMT+6)"
                      : "মিরপুর, ঢাকা-১২১৬ · +৮৮০ ১৫১৮ ৯৬১৮৯৯ · শনি–বৃহঃ সকাল ৯টা–সন্ধ্যা ৬টা"}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    titleEn: "22 Specialized Services",
                    titleBn: "২২টি বিশেষায়িত সেবা",
                    descEn: "Meta Ads (A–Z), Instagram, Google, TikTok, Lead Gen, Retargeting & SEO.",
                    descBn: "মেটা অ্যাডস (A–Z), ইনস্টাগ্রাম, গুগল, টিকটক, লিড জেনারেশন ও এসইও।",
                  },
                  {
                    titleEn: "Websites BDT 8,000+",
                    titleBn: "ওয়েবসাইট ৳৮,০০০ থেকে",
                    descEn: "Starter to Custom Platforms (BDT 8,000 – 2,00,000+) & E-commerce Stores.",
                    descBn: "স্টার্টার থেকে কাস্টম প্ল্যাটফর্ম (৳৮,০০০ – ৳২,০০,০০০+) ও ই-কমার্স স্টোর।",
                  },
                  {
                    titleEn: "AI Video & Software IT",
                    titleBn: "এআই ভিডিও ও সফটওয়্যার",
                    descEn: "AI Video Making, AI Editing, Model Content, Automation & IT Support.",
                    descBn: "এআই ভিডিও মেকিং, এআই এডিটিং, মডেল কনটেন্ট, অটোমেশন ও আইটি সাপোর্ট।",
                  },
                  {
                    titleEn: "Real Estate & Verified BM",
                    titleBn: "রিয়েল এস্টেট ও ভেরিফায়েড BM",
                    descEn: "Property Lead Funnels, Virtual Tours, Verified Ad & Business Manager.",
                    descBn: "প্রপার্টি লিড ফানেল, ভার্চুয়াল ট্যুর, ভেরিফায়েড অ্যাড ও বিজনেস ম্যানেজার।",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-border/80 bg-secondary/40 p-4 space-y-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-cyan-500 shrink-0" />
                      <h3 className="text-sm font-bold text-foreground">
                        {isEnglish ? item.titleEn : item.titleBn}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground dark:text-slate-300 leading-relaxed">
                      {isEnglish ? item.descEn : item.descBn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-14 lg:py-20 gradient-dark text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
            <Card className="bg-slate-900/80 border border-slate-700/80 hover:border-cyan-400/60 rounded-3xl card-3d hover:shadow-2xl hover:shadow-cyan-500/15 transition-all duration-500 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
              <CardContent className="p-6 sm:p-8 relative">
                <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl gradient-primary text-white mb-6 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all duration-300">
                  <Target className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">{t("ourMission")}</h3>
                <p className="mt-4 text-slate-200 leading-relaxed text-sm sm:text-base">
                  {t("missionDescription")}
                </p>
              </CardContent>
            </Card>
            <Card className="bg-slate-900/80 border border-slate-700/80 hover:border-cyan-400/60 rounded-3xl card-3d hover:shadow-2xl hover:shadow-cyan-500/15 transition-all duration-500 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
              <CardContent className="p-6 sm:p-8 relative">
                <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl gradient-primary text-white mb-6 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all duration-300">
                  <Eye className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">{t("ourVision")}</h3>
                <p className="mt-4 text-slate-200 leading-relaxed text-sm sm:text-base">
                  {t("visionDescription")}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide">{t("ourValues")}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              {t("whatDrivesUs")}
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-8">
            {values.map((value) => (
              <Card key={value.title} className="text-center rounded-2xl sm:rounded-3xl border-border/70 hover:border-cyan-500/60 card-3d hover:shadow-2xl hover:shadow-cyan-500/15 transition-all duration-500 bg-card overflow-hidden relative group">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute -top-10 -right-10 w-28 sm:w-36 h-28 sm:h-36 bg-cyan-500/15 rounded-full blur-2xl" />
                </div>
                <CardContent className="p-3.5 sm:p-6 relative">
                  <div className="mx-auto flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl gradient-primary text-white mb-3 sm:mb-4 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cyan-500/30 transition-all duration-300">
                    <value.icon className="h-5 w-5 sm:h-7 sm:w-7" />
                  </div>
                  <h3 className="text-xs sm:text-lg font-bold text-foreground leading-tight">{value.title}</h3>
                  <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-sm text-muted-foreground dark:text-slate-300 leading-snug sm:leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Leadership & Team Section */}
      <section id="team" className="py-14 lg:py-20 bg-secondary/30 overflow-hidden">
        <LeadershipNetworkContainer>
          {/* CEO & Founder Spotlight on TOP as requested */}
          <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
            <div className="mx-auto max-w-2xl text-center mb-10">
              <p className="text-sm font-semibold text-primary uppercase tracking-wide">
                {isEnglish ? "Executive Leadership" : "নির্বাহী নেতৃত্ব"}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                {isEnglish ? "Founder & CEO" : "প্রতিষ্ঠাতা ও প্রধান নির্বাহী কর্মকর্তা"}
              </h2>
            </div>
          </div>

          <FounderCeoSpotlight />

          {/* Then the specialist team below */}
          <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
            <div className="mx-auto max-w-2xl text-center mb-10 px-6 py-4 rounded-2xl bg-background/85 backdrop-blur-md border border-cyan-500/20 shadow-sm">
              <p className="text-sm font-semibold text-primary uppercase tracking-wide">{t("ourTeam")}</p>
              <h2 className="mt-1.5 text-2xl sm:text-4xl font-bold tracking-tight text-foreground text-balance">
                {t("meetExperts")}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-muted-foreground dark:text-slate-300">
                {isEnglish 
                  ? "Our specialized growth engineers, media buyers, and marketing technologists."
                  : "আমাদের বিশেষায়িত গ্রোথ ইঞ্জিনিয়ার, মিডিয়া বায়ার ও মার্কেটিং টেকনোলজিস্ট টিম।"}
              </p>
            </div>
          </div>
          <TeamCarousel />
        </LeadershipNetworkContainer>
      </section>

      {/* CTA Section */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              {t("readyToWork")}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              {t("ctaDescription")}
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="gradient-primary text-primary-foreground">
                <Link href="/contact">
                  {t("getInTouchCta")}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
