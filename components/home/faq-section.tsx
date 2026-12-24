"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { HelpCircle, ChevronDown, ArrowRight, MessageCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { ScrollReveal } from "@/components/ui/motion"

interface FaqItem {
  id: string
  question: string
  questionBn: string
  answer: string
  answerBn: string
  linkHref: string
  linkLabel: string
  linkLabelBn: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "available-services",
    question: "What digital marketing services does Boosting Agency BD provide?",
    questionBn: "বুস্টিং এজেন্সি বিডি কী কী ডিজিটাল মার্কেটিং সেবা প্রদান করে?",
    answer:
      "We provide Facebook & Instagram Ads management, Google Ads (Search, Display, and YouTube), Search Engine Optimization (Technical, On-Page, and Local SEO), custom Web Design & E-commerce Development, Branding & Graphic Design, Content & Video Production, and AI Automation workflows for businesses.",
    answerBn:
      "আমরা ফেসবুক ও ইনস্টাগ্রাম বিজ্ঞাপন ম্যানেজমেন্ট, গুগল অ্যাডস (সার্চ, ডিসপ্লে ও ইউটিউব), সার্চ ইঞ্জিন অপটিমাইজেশন (টেকনিক্যাল, অন-পেজ ও লোকাল SEO), ওয়েব ডিজাইন ও ই-কমার্স ডেভেলপমেন্ট, ব্র্যান্ডিং, কন্টেন্ট ও ভিডিও প্রোডাকশন এবং বিজনেস এআই অটোমেশন সেবা প্রদান করি।",
    linkHref: "/services",
    linkLabel: "Explore All Services",
    linkLabelBn: "সকল সেবাসমূহ দেখুন",
  },
  {
    id: "campaign-setup-management",
    question: "How do you set up and manage Meta and Google advertising campaigns?",
    questionBn: "আপনারা কীভাবে মেটা (ফেসবুক/ইনস্টাগ্রাম) এবং গুগল বিজ্ঞাপন ক্যাম্পেইন পরিচালনা করেন?",
    answer:
      "We begin by reviewing your business goals, product catalog or service offer, and target audience. Our media buyers structure campaigns around clear objectives—such as messaging conversations, lead generation, or website purchases—and handle audience segmentation, creative testing, budget pacing, and ongoing optimization.",
    answerBn:
      "প্রথমে আমরা আপনার ব্যবসার লক্ষ্য, পণ্য বা সেবা এবং টার্গেট অডিয়েন্স বিশ্লেষণ করি। এরপর মেসেজ লিড বা ওয়েবসাইট পারচেজের মতো সুনির্দিষ্ট অবজেক্টিভ অনুযায়ী অডিয়েন্স টার্গেটিং, ক্রিয়েটিভ টেস্টিং, বাজেট পেসিং এবং ধারাবাহিক অপটিমাইজেশনের মাধ্যমে ক্যাম্পেইন পরিচালনা করি।",
    linkHref: "/portfolio",
    linkLabel: "View Real Campaign Screenshots",
    linkLabelBn: "বাস্তব ক্যাম্পেইন স্ক্রিনশট দেখুন",
  },
  {
    id: "budgets-and-fees",
    question: "How do advertising budgets and agency service fees work?",
    questionBn: "বিজ্ঞাপনের বাজেট এবং এজেন্সি সার্ভিস ফি কীভাবে নির্ধারিত হয়?",
    answer:
      "Advertising spend goes directly to the ad platforms (such as Meta or Google) according to your chosen campaign budget, while agency management or project fees depend on the scope of services, number of channels, creative requirements, and technical setup. We work with clear quotations and no long-term contract lock-in.",
    answerBn:
      "বিজ্ঞাপনের মূল বাজেট আপনার নির্বাচিত ক্যাম্পেইন অনুযায়ী সরাসরি অ্যাড প্ল্যাটফর্মে (মেটা বা গুগল) ব্যয় হয়, এবং এজেন্সি সার্ভিস বা ম্যানেজমেন্ট ফি নির্ভর করে কাজের পরিধি, চ্যানেল সংখ্যা ও টেকনিক্যাল সেটআপের ওপর। কোনো দীর্ঘমেয়াদী বাধ্যতামূলক চুক্তি ছাড়াই আমরা শুরুর আগে স্বচ্ছ কোটেশন প্রদান করি।",
    linkHref: "/terms#payment-and-dollar-rates",
    linkLabel: "Read Billing & Service Terms",
    linkLabelBn: "বিলিং ও সার্ভিস নীতিমালা পড়ুন",
  },
  {
    id: "reporting-and-tracking",
    question: "How do you track conversions and report campaign performance?",
    questionBn: "কনভার্সন ট্র্যাকিং এবং ক্যাম্পেইন পারফরম্যান্স রিপোর্টিং কীভাবে করা হয়?",
    answer:
      "For website and e-commerce campaigns, we configure Meta Pixel, server-side Meta Conversion API (CAPI), Google Analytics 4 (GA4), and Google Tag Manager to ensure accurate event attribution. Clients receive transparent performance updates covering amount spent, verified results (messages, leads, or purchases), and cost per result.",
    answerBn:
      "ওয়েবসাইট ও ই-কমার্স ক্যাম্পেইনের সঠিক ডেটা ট্র্যাকিংয়ের জন্য আমরা মেটা পিক্সেল, সার্ভার-সাইড কনভার্সন এপিআই (CAPI), গুগল অ্যানালিটিক্স ৪ (GA4) এবং গুগল ট্যাগ ম্যানেজার সেটআপ করি। ক্লায়েন্টদের মোট খরচ, প্রাপ্ত রেজাল্ট (মেসেজ বা পারচেজ) এবং কস্ট-পার-রেজাল্টের স্বচ্ছ রিপোর্ট প্রদান করা হয়।",
    linkHref: "/services#social-ads",
    linkLabel: "Learn About Ads & Tracking",
    linkLabelBn: "বিজ্ঞাপন ও ট্র্যাকিং সম্পর্কে জানুন",
  },
  {
    id: "project-timelines",
    question: "What are the typical timelines for launching campaigns or digital projects?",
    questionBn: "নতুন বিজ্ঞাপন ক্যাম্পেইন বা ওয়েবসাইট/এসইও প্রজেক্ট শুরু করতে কত সময় লাগে?",
    answer:
      "Standard social media or search advertising campaigns can typically be structured and launched within a few business days once assets, tracking access, and approvals are finalized. Custom website development, e-commerce setups, and technical SEO campaigns follow a milestone-based schedule depending on project complexity.",
    answerBn:
      "প্রয়োজনীয় অ্যাসেট ও পেজ/অ্যাকাউন্ট অ্যাক্সেস পাওয়ার পর সাধারণত কয়েক কার্যদিবসের মধ্যেই সোশ্যাল মিডিয়া বা গুগল অ্যাড ক্যাম্পেইন প্রস্তুত ও চালু করা যায়। কাস্টম ওয়েবসাইট ডেভেলপমেন্ট, ই-কমার্স স্টোর এবং এসইও প্রজেক্টের সময়সীমা কাজের পরিধি অনুযায়ী ধাপে ধাপে নির্ধারিত হয়।",
    linkHref: "/contact",
    linkLabel: "Discuss Your Timeline",
    linkLabelBn: "সময়সীমা নিয়ে আলোচনা করুন",
  },
  {
    id: "web-development-and-seo",
    question: "Do you build e-commerce websites and provide ongoing SEO services?",
    questionBn: "আপনারা কি ই-কমার্স ওয়েবসাইট তৈরি এবং দীর্ঘমেয়াদী এসইও (SEO) সেবা দেন?",
    answer:
      "Yes. Our web and SEO specialists build fast, mobile-responsive websites, landing pages, and e-commerce stores integrated with analytics and conversion tracking. We also conduct technical SEO audits, on-page optimization, content planning, and Local SEO to strengthen long-term organic search visibility.",
    answerBn:
      "হ্যাঁ। আমাদের ওয়েব ও এসইও টিম মোবাইল-রেসপন্সিভ ওয়েবসাইট, হাই-কনভার্টিং ল্যান্ডিং পেজ এবং কনভার্সন ট্র্যাকিং যুক্ত ই-কমার্স সাইট তৈরি করে। পাশাপাশি অর্গানিক সার্চ ভিজিবিলিটি বাড়াতে আমরা টেকনিক্যাল SEO অডিট, অন-পেজ অপটিমাইজেশন এবং লোকাল SEO সেবা দিয়ে থাকি।",
    linkHref: "/services#web-design",
    linkLabel: "Web Design & SEO Services",
    linkLabelBn: "ওয়েব ডিজাইন ও এসইও সেবা",
  },
  {
    id: "getting-started",
    question: "How can I get started with Boosting Agency BD?",
    questionBn: "বুস্টিং এজেন্সি বিডি-এর সাথে আমি কীভাবে কাজ শুরু করতে পারি?",
    answer:
      "You can get started by messaging us directly on WhatsApp at +880 1518 961899 or emailing turjoy144@gmail.com (or via the form on our Contact page). Share your business page or website, primary goals, and requested services—we reply within 24 hours; WhatsApp is usually faster.",
    answerBn:
      "সরাসরি +880 1518 961899 নম্বরে হোয়াটসঅ্যাপে মেসেজ দিয়ে, turjoy144@gmail.com ঠিকানায় ইমেইল করে অথবা Contact পেজে ফর্ম পূরণ করে কাজ শুরু করতে পারেন। আমরা ২৪ ঘন্টার মধ্যে উত্তর দিই; হোয়াটসঅ্যাপে সাধারণত আরও দ্রুত সাড়া পাওয়া যায়।",
    linkHref: "/contact",
    linkLabel: "Contact Us on WhatsApp or Email",
    linkLabelBn: "হোয়াটসঅ্যাপ বা ইমেইলে যোগাযোগ করুন",
  },
  {
    id: "cod-courier-cro",
    question: "How do you reduce fake orders, cancellations, and courier RTO losses for COD e-commerce?",
    questionBn: "COD ই-কমার্সের ফেইক অর্ডার, অর্ডার ক্যান্সেলেশন এবং কুরিয়ার রিটার্ন (RTO) কীভাবে কমানো হয়?",
    answer:
      "We combine landing page Conversion Rate Optimization (CRO) with automated COD confirmation workflows (WhatsApp/SMS verification), risky order pattern detection, and courier performance comparison by delivery success rate and area—reducing wasted shipping fees and improving net delivered orders.",
    answerBn:
      "আমরা ল্যান্ডিং পেজ CRO-এর সাথে অটোমেটেড COD অর্ডার কনফার্মেশন (হোয়াটসঅ্যাপ/SMS ভেরিফিকেশন), সন্দেহজনক অর্ডার শনাক্তকরণ এবং এরিয়া-ভিত্তিক কুরিয়ার ডেলিভারি সাকসেস রেট বিশ্লেষণ সমন্বয় করি, যাতে রিটার্ন (RTO) খরচ কমে এবং প্রকৃত ডেলিভারি বাড়ে।",
    linkHref: "/services#cod-courier-optimization",
    linkLabel: "Explore COD & Courier Optimization",
    linkLabelBn: "COD ও কুরিয়ার অপটিমাইজেশন দেখুন",
  },
  {
    id: "creative-testing-and-profit-bi",
    question: "Do you handle ad creative production, Meta Andromeda testing, and net profit reporting?",
    questionBn: "আপনারা কি অ্যাড ক্রিয়েটিভ প্রোডাকশন, মেটা অ্যান্ড্রোমিডা টেস্টিং এবং নেট প্রফিট রিপোর্টিং করেন?",
    answer:
      "Yes. Our creative workflow builds static, video, and UGC-style ads structured around hook and angle testing for Meta Andromeda broad targeting. Alongside ad spend and ROAS, our Profit & BI tracking factors product COGS, courier charges, return costs, and customer LTV—and includes an interactive E-commerce Profit Calculator on our Services page.",
    answerBn:
      "হ্যাঁ। আমরা মেটা অ্যান্ড্রোমিডা ব্রড টার্গেটিংয়ের জন্য হুক ও অ্যাঙ্গেল টেস্টিং-ভিত্তিক স্ট্যাটিক, ভিডিও ও UGC ক্রিয়েটিভ তৈরি করি। অ্যাড স্পেন্ড ও ROAS-এর পাশাপাশি আমাদের প্রফিট BI সিস্টেমে প্রোডাক্ট খরচ, কুরিয়ার ফি, রিটার্ন কস্ট ও LTV বিশ্লেষণ করা হয়—এবং সার্ভিস পেজে ইন্টারঅ্যাক্টিভ প্রফিট ক্যালকুলেটর রয়েছে।",
    linkHref: "/services#profit-bi",
    linkLabel: "Open Profit BI & Calculator",
    linkLabelBn: "প্রফিট BI ও ক্যালকুলেটর দেখুন",
  },
]

export function HomeFaq() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id)

  const faqSchema = useMemo(() => {
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": "https://boostingagencyofficial.site/#faq",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    }
  }, [])

  return (
    <section id="faq" className="py-14 lg:py-20 bg-background relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <ScrollReveal className="text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-semibold mb-3 border border-cyan-500/20">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{isEnglish ? "Frequently Asked Questions" : "সচরাচর জিজ্ঞাসিত প্রশ্নাবলী (FAQ)"}</span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            {isEnglish
              ? "Common Questions About Our Services & Process"
              : "আমাদের সেবা ও কাজের প্রক্রিয়া সম্পর্কে সাধারণ প্রশ্নোত্তর"}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            {isEnglish
              ? "Clear, straightforward answers about campaign setup, budgets, conversion tracking, web development, and how we work."
              : "ক্যাম্পেইন সেটআপ, বাজেট, কনভার্সন ট্র্যাকিং, ওয়েব ডেভেলপমেন্ট এবং আমাদের কাজের নিয়ম সম্পর্কে স্পষ্ট ধারণা নিন।"}
          </p>
        </ScrollReveal>

        <div className="mt-10 space-y-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "border-cyan-500/60 bg-card shadow-md shadow-cyan-500/5"
                    : "border-border/70 bg-card/70 hover:border-border"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  >
                    <span className="text-sm sm:text-base font-bold text-foreground leading-snug">
                      {isEnglish ? item.question : item.questionBn}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-cyan-500 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={`faq-panel-${item.id}`}
                  aria-hidden={!isOpen}
                  className={
                    isOpen
                      ? "px-5 pb-5 sm:px-6 sm:pb-6 pt-0 space-y-3 border-t border-border/40"
                      : "hidden"
                  }
                >
                  <p className="pt-3 text-xs sm:text-sm text-muted-foreground dark:text-slate-300 leading-relaxed">
                    {isEnglish ? item.answer : item.answerBn}
                  </p>
                  <div>
                    <Link
                      href={item.linkHref}
                      className="inline-flex items-center text-xs font-semibold text-primary dark:text-cyan-400 hover:text-cyan-500 transition-colors"
                    >
                      <span>{isEnglish ? item.linkLabel : item.linkLabelBn}</span>
                      <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Post-FAQ Contact & WhatsApp CTA */}
        <ScrollReveal className="mt-10 rounded-3xl border border-emerald-500/30 bg-secondary/40 p-6 sm:p-8 text-center">
          <h3 className="text-lg sm:text-xl font-bold text-foreground">
            {isEnglish
              ? "Still have questions about your business campaign?"
              : "আপনার ব্যবসার ক্যাম্পেইন সম্পর্কে আরও কিছু জানতে চান?"}
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
            {isEnglish
              ? "Reach out directly on WhatsApp (+880 1518 961899) or email turjoy144@gmail.com. Reply within 24 hours; WhatsApp is usually faster."
              : "সরাসরি হোয়াটসঅ্যাপ (+880 1518 961899) বা ইমেইলে (turjoy144@gmail.com) যোগাযোগ করুন। ২৪ ঘণ্টার মধ্যে উত্তর পাবেন; হোয়াটসঅ্যাপ সাধারণত দ্রুত।"}
          </p>
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Button asChild size="lg" className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl shadow-md shadow-emerald-500/20">
              <a
                href="https://wa.me/8801518961899"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                <span>{isEnglish ? "Message on WhatsApp (+880 1518 961899)" : "হোয়াটসঅ্যাপে মেসেজ করুন"}</span>
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-2xl border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/20"
            >
              <Link href="/contact">
                <span>{isEnglish ? "Contact Page & Email" : "যোগাযোগ পেজ ও ইমেইল"}</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
