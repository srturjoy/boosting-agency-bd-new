"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Search, Globe, Palette, Lightbulb, Video, Bot, TrendingUp, CheckCircle2, Sparkles, ExternalLink, Code2, Workflow, Cpu, Target, ShoppingBag, BarChart3 } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { ScrollReveal, fadeInUp, slideInLeft, slideInRight, staggerContainer } from "@/components/ui/motion"

export default function ServicesPage() {
  const { language, t } = useLanguage()
  const isEnglish = language === "en"

  const services = [
    {
      id: "social-ads",
      title: isEnglish ? "Facebook & Instagram Ads" : "ফেসবুক ও ইনস্টাগ্রাম বিজ্ঞাপন",
      description: isEnglish 
        ? "Reach your target audience with precision-targeted social media advertising campaigns that drive real results."
        : "প্রকৃত ফলাফল চালানো সঠিক-টার্গেটেড সোশ্যাল মিডিয়া বিজ্ঞাপন ক্যাম্পেইন দিয়ে আপনার টার্গেট অডিয়েন্সে পৌঁছান।",
      icon: "social-ads-svg",
      image: "/images/services/social-ads.webp",
      features: isEnglish ? [
        "Advanced audience targeting",
        "A/B testing and optimization",
        "Retargeting campaigns",
        "Lead generation ads",
        "E-commerce catalog ads",
        "Story and Reel ads",
      ] : [
        "অ্যাডভান্সড অডিয়েন্স টার্গেটিং",
        "A/B টেস্টিং এবং অপ্টিমাইজেশন",
        "রিটার্গেটিং ক্যাম্পেইন",
        "লিড জেনারেশন বিজ্ঞাপন",
        "ই-কমার্স ক্যাটালগ বিজ্ঞাপন",
        "স্টোরি এবং রিল বিজ্ঞাপন",
      ],
      benefits: isEnglish 
        ? "Our social media advertising experts create campaigns that not only reach your target audience but convert them into paying customers."
        : "আমাদের সোশ্যাল মিডিয়া বিজ্ঞাপন বিশেষজ্ঞরা এমন ক্যাম্পেইন তৈরি করেন যা শুধু আপনার টার্গেট অডিয়েন্সে পৌঁছায় না বরং তাদের পেইং কাস্টমারে রূপান্তর করে।",
    },
    {
      id: "google-ads",
      title: isEnglish ? "Google Ads Management" : "গুগল বিজ্ঞাপন ম্যানেজমেন্ট",
      description: isEnglish 
        ? "Drive qualified traffic and conversions with expertly managed Google Ads campaigns across Search, Display, and YouTube."
        : "সার্চ, ডিসপ্লে এবং ইউটিউব জুড়ে দক্ষভাবে পরিচালিত গুগল বিজ্ঞাপন ক্যাম্পেইন দিয়ে যোগ্য ট্রাফিক এবং কনভার্সন চালান।",
      icon: Search,
      image: "/images/services/google-ads.webp",
      features: isEnglish ? [
        "Search campaign optimization",
        "Display network advertising",
        "YouTube video ads",
        "Shopping campaigns",
        "Performance Max campaigns",
        "Remarketing strategies",
      ] : [
        "সার্চ ক্যাম্পেইন অপ্টিমাইজেশন",
        "ডিসপ্লে নেটওয়ার্ক বিজ্ঞাপন",
        "ইউটিউব ভিডিও বিজ্ঞাপন",
        "শপিং ক্যাম্পেইন",
        "পারফরম্যান্স ম্যাক্স ক্যাম্পেইন",
        "রিমার্কেটিং কৌশল",
      ],
      benefits: isEnglish 
        ? "We help you capture high-intent customers actively searching for your products or services on Google."
        : "আমরা আপনাকে গুগলে সক্রিয়ভাবে আপনার পণ্য বা সেবা খুঁজছেন এমন উচ্চ-ইন্টেন্ট গ্রাহকদের ক্যাপচার করতে সাহায্য করি।",
    },
    {
      id: "seo",
      title: isEnglish ? "SEO Services" : "এসইও সেবা",
      description: isEnglish 
        ? "Improve your search rankings and drive organic traffic with our proven SEO strategies and techniques."
        : "আমাদের প্রমাণিত এসইও কৌশল এবং কৌশল দিয়ে আপনার সার্চ র‍্যাংকিং উন্নত করুন এবং অর্গানিক ট্রাফিক চালান।",
      icon: TrendingUp,
      image: "/images/services/seo.webp",
      features: isEnglish ? [
        "Technical SEO audits",
        "On-page optimization",
        "Content strategy & creation",
        "Link building",
        "Local SEO",
        "E-commerce SEO",
      ] : [
        "টেকনিক্যাল SEO অডিট",
        "অন-পেজ অপ্টিমাইজেশন",
        "কন্টেন্ট কৌশল ও তৈরি",
        "লিংক বিল্ডিং",
        "লোকাল SEO",
        "ই-কমার্স SEO",
      ],
      benefits: isEnglish 
        ? "Achieve sustainable growth with organic search traffic that compounds over time and reduces dependency on paid advertising."
        : "অর্গানিক সার্চ ট্রাফিক দিয়ে টেকসই বৃদ্ধি অর্জন করুন যা সময়ের সাথে বাড়ে এবং পেইড বিজ্ঞাপনের উপর নির্ভরতা কমায়।",
    },
    {
      id: "web-design",
      title: isEnglish ? "Web Design & Development" : "ওয়েব ডিজাইন ও ডেভেলপমেন্ট",
      description: isEnglish 
        ? "Create stunning, high-converting websites that represent your brand and deliver exceptional user experiences."
        : "আশ্চর্যজনক, উচ্চ-রূপান্তরকারী ওয়েবসাইট তৈরি করুন যা আপনার ব্র্যান্ডের প্রতিনিধিত্ব করে এবং ব্যতিক্রমী ব্যবহারকারীর অভিজ্ঞতা প্রদান করে।",
      icon: Globe,
      image: "/images/services/web-design.webp",
      features: isEnglish ? [
        "Custom website design",
        "E-commerce development",
        "Landing page creation",
        "Mobile-responsive design",
        "Speed optimization",
        "CMS integration",
      ] : [
        "কাস্টম ওয়েবসাইট ডিজাইন",
        "ই-কমার্স ডেভেলপমেন্ট",
        "ল্যান্ডিং পেজ তৈরি",
        "মোবাইল-রেসপন্সিভ ডিজাইন",
        "স্পিড অপ্টিমাইজেশন",
        "CMS ইন্টিগ্রেশন",
      ],
      benefits: isEnglish 
        ? "Your website is your digital storefront. We create websites that not only look beautiful but convert visitors into customers."
        : "আপনার ওয়েবসাইট আপনার ডিজিটাল স্টোরফ্রন্ট। আমরা এমন ওয়েবসাইট তৈরি করি যা শুধু সুন্দর দেখায় না বরং ভিজিটরদের গ্রাহকে রূপান্তর করে।",
    },
    {
      id: "strategy",
      title: isEnglish ? "Digital Marketing Strategy" : "ডিজিটাল মার্কেটিং কৌশল",
      description: isEnglish 
        ? "Comprehensive strategies to achieve your business goals through integrated digital marketing channels."
        : "সমন্বিত ডিজিটাল মার্কেটিং চ্যানেলের মাধ্যমে আপনার ব্যবসায়িক লক্ষ্য অর্জনের জন্য সম্পূর্ণ কৌশল।",
      icon: Lightbulb,
      image: "/images/services/strategy.webp",
      features: isEnglish ? [
        "Market research & analysis",
        "Competitor analysis",
        "Channel strategy",
        "Budget allocation",
        "KPI development",
        "Growth roadmap",
      ] : [
        "মার্কেট রিসার্চ ও বিশ্লেষণ",
        "প্রতিযোগী বিশ্লেষণ",
        "চ্যানেল কৌশল",
        "বাজেট বরাদ্দ",
        "KPI ডেভেলপমেন্ট",
        "গ্রোথ রোডম্যাপ",
      ],
      benefits: isEnglish 
        ? "Get a clear roadmap to achieve your marketing goals with strategies tailored to your specific business needs."
        : "আপনার নির্দিষ্ট ব্যবসায়িক প্রয়োজনের জন্য তৈরি কৌশল সহ আপনার মার্কেটিং লক্ষ্য অর্জনের জন্য একটি স্পষ্ট রোডম্যাপ পান।",
    },
    {
      id: "branding",
      title: isEnglish ? "Branding & Design" : "ব্র্যান্ডিং ও ডিজাইন",
      description: isEnglish 
        ? "Build a memorable brand identity that resonates with your target audience and stands out from competitors."
        : "একটি স্মরণীয় ব্র্যান্ড পরিচয় তৈরি করুন যা আপনার টার্গেট অডিয়েন্সের সাথে অনুরণিত হয় এবং প্রতিযোগীদের থেকে আলাদা।",
      icon: Palette,
      image: "/images/services/branding.webp",
      features: isEnglish ? [
        "Logo design",
        "Brand identity systems",
        "Brand guidelines",
        "Marketing collateral",
        "Social media graphics",
        "Packaging design",
      ] : [
        "লোগো ডিজাইন",
        "ব্র্যান্ড আইডেন্টিটি সিস্টেম",
        "ব্র্যান্ড গাইডলাইন",
        "মার্কেটিং ম্যাটেরিয়াল",
        "সোশ্যাল মিডিয়া গ্রাফিক্স",
        "প্যাকেজিং ডিজাইন",
      ],
      benefits: isEnglish 
        ? "Create a cohesive brand experience that builds trust and recognition across all customer touchpoints."
        : "সমস্ত গ্রাহক টাচপয়েন্ট জুড়ে বিশ্বাস এবং স্বীকৃতি তৈরি করে এমন একটি সুসংগত ব্র্যান্ড অভিজ্ঞতা তৈরি করুন।",
    },
    {
      id: "content",
      title: isEnglish ? "Content & Video Production" : "কন্টেন্ট ও ভিডিও প্রোডাকশন",
      description: isEnglish 
        ? "Engaging content that tells your story and connects with your audience across all platforms."
        : "আকর্ষণীয় কন্টেন্ট যা আপনার গল্প বলে এবং সমস্ত প্ল্যাটফর্ম জুড়ে আপনার অডিয়েন্সের সাথে সংযুক্ত হয়।",
      icon: Video,
      image: "/images/services/content.webp",
      features: isEnglish ? [
        "Video production",
        "Social media content",
        "Blog & article writing",
        "Copywriting",
        "Photography",
        "Animation & motion graphics",
      ] : [
        "ভিডিও প্রোডাকশন",
        "সোশ্যাল মিডিয়া কন্টেন্ট",
        "ব্লগ ও আর্টিকেল লেখা",
        "কপিরাইটিং",
        "ফটোগ্রাফি",
        "অ্যানিমেশন ও মোশন গ্রাফিক্স",
      ],
      benefits: isEnglish 
        ? "Content is king. We create compelling content that engages your audience and drives them to take action."
        : "কন্টেন্ট রাজা। আমরা আকর্ষণীয় কন্টেন্ট তৈরি করি যা আপনার অডিয়েন্সকে এনগেজ করে এবং তাদের অ্যাকশন নিতে চালিত করে।",
    },
    {
      id: "ai-automation",
      title: isEnglish ? "AI Automation for Business" : "ব্যবসার জন্য এআই অটোমেশন",
      description: isEnglish 
        ? "Leverage AI to automate workflows, improve efficiency, and scale your business operations."
        : "ওয়ার্কফ্লো অটোমেট করতে, দক্ষতা উন্নত করতে এবং আপনার ব্যবসায়িক অপারেশন স্কেল করতে AI ব্যবহার করুন।",
      icon: Bot,
      image: "/images/services/ai-automation.webp",
      features: isEnglish ? [
        "Chatbot development",
        "Marketing automation",
        "AI-powered analytics",
        "Customer service automation",
        "Email automation",
        "CRM integration",
      ] : [
        "চ্যাটবট ডেভেলপমেন্ট",
        "মার্কেটিং অটোমেশন",
        "AI-পাওয়ার্ড অ্যানালিটিক্স",
        "কাস্টমার সার্ভিস অটোমেশন",
        "ইমেইল অটোমেশন",
        "CRM ইন্টিগ্রেশন",
      ],
      benefits: isEnglish 
        ? "Stay ahead of the competition by leveraging cutting-edge AI technology to streamline operations and improve customer experience."
        : "অপারেশন সুগম করতে এবং গ্রাহক অভিজ্ঞতা উন্নত করতে অত্যাধুনিক AI প্রযুক্তি ব্যবহার করে প্রতিযোগিতায় এগিয়ে থাকুন।",
    },
    {
      id: "web-app",
      title: isEnglish ? "Web App & Software Development" : "ওয়েব অ্যাপ ও সফটওয়্যার ডেভেলপমেন্ট",
      description: isEnglish
        ? "Build fast, scalable custom web applications, SaaS platforms, client portals, and internal business dashboards engineered with modern full-stack frameworks."
        : "আধুনিক ফুল-স্ট্যাক ফ্রেমওয়ার্ক ব্যবহার করে দ্রুতগতির, স্কেলেবল কাস্টম ওয়েব অ্যাপ্লিকেশন, SaaS প্ল্যাটফর্ম, ক্লায়েন্ট পোর্টাল এবং বিজনেস ড্যাশবোর্ড তৈরি করুন।",
      icon: Code2,
      image: "/images/services/web-app.webp",
      features: isEnglish ? [
        "Custom Next.js & React web apps",
        "SaaS & MVP architecture",
        "Admin panels & client portals",
        "Secure API & database integration",
        "Payment & bKash/SSLCommerz gateway",
        "Cloud deployment & performance tuning",
      ] : [
        "কাস্টম Next.js ও React ওয়েব অ্যাপ",
        "SaaS ও MVP আর্কিটেকচার",
        "অ্যাডমিন প্যানেল ও ক্লায়েন্ট পোর্টাল",
        "নিরাপদ API ও ডাটাবেস ইন্টিগ্রেশন",
        "পেমেন্ট ও bKash/SSLCommerz গেটওয়ে",
        "ক্লাউড ডিপ্লয়মেন্ট ও স্পিড অপ্টিমাইজেশন",
      ],
      benefits: isEnglish
        ? "Turn your business workflows or product idea into a reliable, high-speed web application built to scale with your users."
        : "আপনার ব্যবসার প্রসেস বা প্রোডাক্ট আইডিয়াকে নির্ভরযোগ্য ও দ্রুতগতির ওয়েব অ্যাপ্লিকেশনে রূপান্তর করুন যা ব্যবসার সাথে সহজেই স্কেল করে।",
    },
    {
      id: "automation",
      title: isEnglish ? "Business Process Automation" : "বিজনেস প্রসেস অটোমেশন",
      description: isEnglish
        ? "Eliminate repetitive manual tasks by connecting your CRM, ad leads, messaging apps, Google Sheets, order pipelines, and invoicing into automated workflows."
        : "CRM, বিজ্ঞাপনের লিড, মেসেজিং অ্যাপ, গুগল শিট, অর্ডার পাইপলাইন এবং ইনভয়েসিং সংযুক্ত করে পুনরাবৃত্তিমূলক ম্যানুয়াল কাজ সম্পূর্ণ অটোমেট করুন।",
      icon: Workflow,
      image: "/images/services/automation.webp",
      features: isEnglish ? [
        "n8n, Make & Zapier pipelines",
        "Instant ad-lead to CRM syncing",
        "Automated email, SMS & messaging alerts",
        "Order & invoice workflow automation",
        "Automated reporting dashboards",
        "Custom webhook & API bridges",
      ] : [
        "n8n, Make ও Zapier অটোমেশন পাইপলাইন",
        "অ্যাড লিড থেকে তাৎক্ষণিক CRM সিঙ্ক",
        "অটোমেটেড ইমেইল, SMS ও মেসেজিং নোটিফিকেশন",
        "অর্ডার ও ইনভয়েস ওয়ার্কফ্লো অটোমেশন",
        "অটোমেটেড রিপোর্টিং ড্যাশবোর্ড",
        "কাস্টম ওয়েবহুক ও API ইন্টিগ্রেশন",
      ],
      benefits: isEnglish
        ? "Save dozens of operational hours every week, respond to leads in seconds, and remove human bottlenecks across sales and fulfillment."
        : "প্রতি সপ্তাহে অসংখ্য কর্মঘণ্টা সাশ্রয় করুন, মুহূর্তেই লিডের উত্তর দিন এবং সেলস ও অপারেশনে ম্যানুয়াল ত্রুটি দূর করুন।",
    },
    {
      id: "ai-agent",
      title: isEnglish ? "AI Agent Build" : "এআই এজেন্ট বিল্ড",
      description: isEnglish
        ? "Deploy intelligent, autonomous AI agents trained on your business catalog and SOPs to qualify leads, book appointments, and assist customers efficiently."
        : "আপনার ব্যবসার প্রোডাক্ট ক্যাটালগ ও নির্দেশিকা অনুযায়ী প্রশিক্ষিত বুদ্ধিমান AI এজেন্ট তৈরি করুন যা লিড যাচাই, অ্যাপয়েন্টমেন্ট বুকিং ও সেলস পরিচালনা করে।",
      icon: Cpu,
      image: "/images/services/ai-agent.webp",
      features: isEnglish ? [
        "Automated AI sales & support agents",
        "Bangla, English & Banglish NLP",
        "Messenger, WhatsApp & Web deployment",
        "Knowledge-base (RAG) product training",
        "Automated order taking & booking",
        "Seamless human handover routing",
      ] : [
        "২৪/৭ এআই সেলস ও সাপোর্ট এজেন্ট",
        "বাংলা, ইংরেজি ও বাংলিশ ভাষায় দক্ষ",
        "মেসেঞ্জার, হোয়াটসঅ্যাপ ও ওয়েব ইন্টিগ্রেশন",
        "প্রোডাক্ট ক্যাটালগ ও নলেজ-বেস (RAG) ট্রেনিং",
        "অটোমেটেড অর্ডার গ্রহণ ও অ্যাপয়েন্টমেন্ট বুকিং",
        "প্রয়োজনে সরাসরি হিউম্যান এজেন্টে ট্রান্সফার",
      ],
      benefits: isEnglish
        ? "Never miss an inquiry at midnight or peak campaign hours — convert cold clicks into qualified buyers automatically."
        : "রাত-দিন কিংবা পিক ক্যাম্পেইন সময়ে একটি ইনকোয়ারিও মিস হবে না — প্রতিটি ক্লিককে স্বয়ংক্রিয়ভাবে ক্রেতায় রূপান্তর করুন।",
    },
    {
      id: "lead-gen",
      title: isEnglish ? "Lead Generation Campaigns" : "লিড জেনারেশন ক্যাম্পেইন",
      description: isEnglish
        ? "Build predictable, high-intent B2B and B2C customer acquisition funnels across Meta Instant Forms, Google Search, and high-converting landing pages."
        : "মেটা ইনস্ট্যান্ট ফর্ম, গুগল সার্চ এবং উচ্চ-রূপান্তরকারী ল্যান্ডিং পেজের মাধ্যমে B2B ও B2C ব্যবসার জন্য নিয়মিত মানসম্মত লিড জেনারেট করুন।",
      icon: Target,
      image: "/images/services/lead-gen.webp",
      features: isEnglish ? [
        "Meta Instant Forms & Messenger funnels",
        "High-intent Google Search lead ads",
        "Lead qualification & filtering logic",
        "Conversion-focused landing pages",
        "Real-time CRM & Google Sheet sync",
        "Cost-per-lead (CPL) optimization",
      ] : [
        "মেটা ইনস্ট্যান্ট ফর্ম ও মেসেঞ্জার ফানেল",
        "হাই-ইন্টেন্ট গুগল সার্চ লিড বিজ্ঞাপন",
        "কোয়ালিটি লিড ফিল্টারিং ও যাচাইকরণ",
        "কনভার্সন-কেন্দ্রিক ল্যান্ডিং পেজ",
        "রিয়েল-টাইম CRM ও গুগল শিট সিঙ্ক",
        "কস্ট-পার-লিড (CPL) অপ্টিমাইজেশন",
      ],
      benefits: isEnglish
        ? "Fill your sales pipeline with verified phone numbers and buyer inquiries ready for your team to close."
        : "আপনার সেলস টিমের জন্য যাচাইকৃত ফোন নম্বর ও আগ্রহী ক্রেতাদের নিয়মিত প্রবাহ নিশ্চিত করুন।",
    },
    {
      id: "ecom-ads",
      title: isEnglish ? "E-commerce Ads Scaling" : "ই-কমার্স অ্যাডস স্কেলিং",
      description: isEnglish
        ? "Scale online store revenue profitably with Advantage+ Shopping, dynamic product catalogs, full-funnel retargeting, and ROAS-focused creative testing."
        : "Advantage+ শপিং, ডাইনামিক প্রোডাক্ট ক্যাটালগ, ফুল-ফানেল রিটার্গেটিং এবং ROAS-কেন্দ্রিক ক্রিয়েটিভ টেস্টিংয়ের মাধ্যমে আপনার অনলাইন স্টোরের বিক্রি বাড়ান।",
      icon: ShoppingBag,
      image: "/images/services/ecom-ads.webp",
      features: isEnglish ? [
        "Meta Advantage+ Shopping campaigns",
        "Dynamic Product Catalog (DPA) ads",
        "Google Shopping & PMax scaling",
        "Abandoned cart recovery funnels",
        "High-converting UGC & video creatives",
        "Daily ROAS & CPA bid optimization",
      ] : [
        "মেটা Advantage+ শপিং ক্যাম্পেইন",
        "ডাইনামিক প্রোডাক্ট ক্যাটালগ (DPA) বিজ্ঞাপন",
        "গুগল শপিং ও PMax স্কেলিং",
        "অ্যাবান্ডন্ড কার্ট রিকভারি ফানেল",
        "উচ্চ-রূপান্তরকারী UGC ও ভিডিও ক্রিয়েটিভ",
        "দৈনিক ROAS ও CPA বিড অপ্টিমাইজেশন",
      ],
      benefits: isEnglish
        ? "Turn your WooCommerce, Shopify, or custom e-commerce store into a predictable revenue engine backed by verified purchase data."
        : "আপনার WooCommerce, Shopify বা কাস্টম ই-কমার্স স্টোরকে যাচাইকৃত পারচেজ ডেটানির্ভর নিয়মিত আয়ের ইঞ্জিনে পরিণত করুন।",
    },
    {
      id: "analytics",
      title: isEnglish ? "Marketing Analytics & Tracking" : "মার্কেটিং অ্যানালিটিক্স ও ট্র্যাকিং",
      description: isEnglish
        ? "Eliminate blind ad spending with rock-solid Server-Side Meta CAPI, Google Analytics 4 (GA4), Google Tag Manager, and live executive attribution dashboards."
        : "সার্ভার-সাইড মেটা CAPI, গুগল অ্যানালিটিক্স ৪ (GA4), গুগল ট্যাগ ম্যানেজার এবং লাইভ অ্যাট্রিবিউশন ড্যাশবোর্ডের মাধ্যমে প্রতিটি টাকার রিটার্ন নিখুঁতভাবে পরিমাপ করুন।",
      icon: BarChart3,
      image: "/images/services/analytics.webp",
      features: isEnglish ? [
        "Meta Pixel & Server-Side CAPI setup",
        "Event deduplication & EMQ 8.0+ tuning",
        "Google Analytics 4 (GA4) & sGTM",
        "Enhanced e-commerce funnel events",
        "iOS 14.5+ & ad-blocker signal recovery",
        "Custom Looker Studio KPI dashboards",
      ] : [
        "মেটা পিক্সেল ও সার্ভার-সাইড CAPI সেটআপ",
        "ইভেন্ট ডি-ডুপ্লিকেশন ও EMQ ৮.০+ অপ্টিমাইজেশন",
        "গুগল অ্যানালিটিক্স ৪ (GA4) ও sGTM",
        "এনহ্যান্সড ই-কমার্স ফানেল ইভেন্ট ট্র্যাকিং",
        "iOS 14.5+ ও অ্যাড-ব্লকার ডাটা রিকভারি",
        "কাস্টম Looker Studio KPI ড্যাশবোর্ড",
      ],
      benefits: isEnglish
        ? "Feed Meta and Google algorithms clean first-party conversion signals to lower acquisition costs and reveal exactly which ads drive profit."
        : "মেটা ও গুগল অ্যালগরিদমকে নির্ভুল ফার্স্ট-পার্টি কনভার্সন সিগন্যাল দিন, বিজ্ঞাপনের খরচ কমান এবং কোন অ্যাড থেকে আসল লাভ আসছে তা স্পষ্ট দেখুন।",
    },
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
                {/* Subtle decorative glow orb */}
                <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-primary/10 blur-2xl group-hover:bg-primary/20 transition-all duration-500" />
                <div className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-cyan-400/10 blur-2xl group-hover:bg-cyan-400/20 transition-all duration-500" />

                <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{isEnglish ? "Complete Service Catalog" : "সম্পূর্ণ সার্ভিস ক্যাটালগ"}</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors duration-200">
                      {isEnglish
                        ? "Explore All Our Digital Marketing Services"
                        : "আমাদের সকল ডিজিটাল মার্কেটিং সেবা এক্সপ্লোর করুন"}
                    </h2>

                    <p className="text-sm sm:text-base text-muted-foreground dark:text-slate-300 leading-relaxed">
                      {isEnglish
                        ? "Discover our complete range of digital marketing, advertising, tracking, and growth solutions."
                        : "আমাদের সম্পূর্ণ ডিজিটাল মার্কেটিং, বিজ্ঞাপন, ট্র্যাকিং এবং বিজনেস গ্রোথ সলিউশনসমূহ বিস্তারিত জানুন।"}
                    </p>
                  </div>

                  <div className="shrink-0 flex items-center">
                    <span className="inline-flex items-center justify-center gap-2 rounded-xl gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 group-hover:shadow-lg group-hover:shadow-primary/40 group-hover:scale-[1.03] transition-all duration-200">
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
          <div className="space-y-16 lg:space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                itemScope
                itemType="https://schema.org/Service"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.05 }}
                variants={staggerContainer}
                className={`grid grid-cols-1 gap-12 lg:grid-cols-2 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <motion.div 
                  className={index % 2 === 1 ? "lg:order-2" : ""}
                  variants={index % 2 === 0 ? slideInLeft : slideInRight}
                >
                  <div className="flex items-center gap-3 mb-4">
                    {service.icon === "social-ads-svg" ? (
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#1877F2] via-[#E1306C] to-[#F77737] text-white shrink-0 shadow-lg hover:scale-110 transition-transform duration-300">
                        <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill="white" fillOpacity="0.2"/>
                          <path d="M16 8H14C13.45 8 13 8.45 13 9V10H16L15.5 13H13V20H10V13H8V10H10V8.5C10 6.57 11.57 5 13.5 5H16V8Z" fill="white"/>
                          <circle cx="17" cy="7" r="3" fill="white" fillOpacity="0.3"/>
                          <path d="M17 5.5V8.5M15.5 7H18.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                      </div>
                    ) : service.icon && typeof service.icon !== "string" ? (
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-primary text-primary-foreground shrink-0 hover:scale-110 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300">
                        <service.icon className="h-6 w-6" />
                      </div>
                    ) : null}
                    <h2 itemProp="name" className="text-3xl font-bold text-foreground">{service.title}</h2>
                  </div>
                  <p itemProp="description" className="text-lg text-muted-foreground dark:text-slate-300 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <p className="text-foreground dark:text-slate-100 font-medium mb-6">
                    {service.benefits}
                  </p>
                  <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8"
                  >
                    {service.features.map((feature) => (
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
                    className="relative aspect-[16/10] overflow-hidden rounded-3xl group"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
                  >
                    <Image
                      src={service.image}
                      alt={`${service.title} — Boosting Agency BD`}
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
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 lg:py-20 gradient-primary relative overflow-hidden">
        {/* Animated glow orbs */}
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
