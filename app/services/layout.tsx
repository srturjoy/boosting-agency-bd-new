import type { Metadata } from "next"
import React from "react"

export const metadata: Metadata = {
  title: "E-Commerce Growth, Performance Marketing, CRO, COD & AI Automation Services",
  description:
    "Explore Boosting Agency BD's 17 e-commerce growth & digital marketing services in Bangladesh: Meta Andromeda Ads, Google & TikTok Ads, Creative Production & UGC Testing, CRO, COD & Courier Optimization, AI & WhatsApp Automation, Server-Side CAPI/sGTM, and Profit BI.",
  keywords: [
    "E-commerce Growth Agency Bangladesh",
    "Meta Andromeda Ads Management Dhaka",
    "Digital Marketing Services Bangladesh",
    "Facebook Boosting Service BD",
    "Google & TikTok Ads Agency Bangladesh",
    "Creative Production & UGC Ads Bangladesh",
    "COD Order Verification & Courier Optimization BD",
    "Conversion Rate Optimization CRO Bangladesh",
    "E-commerce Profit BI & Server-Side CAPI sGTM",
    "WhatsApp Business Automation & AI Agent Build Bangladesh",
    "SEO Services Bangladesh",
    "Web App and Software Development Dhaka",
    "Boosting Agency BD Services",
    "ডিজিটাল মার্কেটিং সার্ভিস বাংলাদেশ",
    "ই-কমার্স গ্রোথ এজেন্সি ঢাকা",
  ],
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://boostingagencyofficial.site/services",
    languages: {
      "en-US": "https://boostingagencyofficial.site/services",
      "bn-BD": "https://boostingagencyofficial.site/services",
      "x-default": "https://boostingagencyofficial.site/services",
    },
  },
  openGraph: {
    title: "Digital Marketing, Web App, Automation & AI Services | Boosting Agency BD",
    description:
      "Full-funnel Facebook & Instagram Ads, Google Ads, SEO, Web App & Software Development, Business Process Automation, AI Agent Build, and Marketing Analytics in Bangladesh.",
    url: "https://boostingagencyofficial.site/services",
    siteName: "Boosting Agency BD",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    type: "website",
    images: [
      {
        url: "https://boostingagencyofficial.site/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Boosting Agency BD — Digital Marketing, Web App & AI Automation Services",
        type: "image/jpeg",
      },
      {
        url: "https://boostingagencyofficial.site/images/services/social-ads.webp",
        width: 800,
        height: 500,
        alt: "Boosting Agency BD — Facebook & Instagram Ads and Digital Marketing Services",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing, Web App, Automation & AI Services | Boosting Agency BD",
    description:
      "Full-funnel Facebook & Instagram Ads, Google Ads, SEO, Web App & Software Development, Business Process Automation, and AI Agent Build in Bangladesh.",
    images: ["https://boostingagencyofficial.site/og-image.jpg"],
  },
}

const servicesPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["WebPage", "CollectionPage"],
      "@id": "https://boostingagencyofficial.site/services#webpage",
      url: "https://boostingagencyofficial.site/services",
      name: "Digital Marketing, Meta Ads, Google Ads, SEO & Web Design Services | Boosting Agency BD",
      description:
        "Explore Boosting Agency BD's digital marketing services: Facebook & Instagram Ads, Google Ads, Technical & Local SEO, Web Design & Development, Branding, Content Production, and AI Automation.",
      isPartOf: {
        "@id": "https://boostingagencyofficial.site/#website",
      },
      about: {
        "@id": "https://boostingagencyofficial.site/#organization",
      },
      breadcrumb: {
        "@id": "https://boostingagencyofficial.site/services#breadcrumb",
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": "https://boostingagencyofficial.site/images/services/social-ads.webp#primaryimage",
        url: "https://boostingagencyofficial.site/images/services/social-ads.webp",
        contentUrl: "https://boostingagencyofficial.site/images/services/social-ads.webp",
        width: 800,
        height: 500,
        encodingFormat: "image/webp",
        caption: "Facebook & Instagram Ads and Digital Marketing Services — Boosting Agency BD",
      },
      datePublished: "2024-01-01T00:00:00+06:00",
      dateModified: "2026-10-24T12:00:00+06:00",
      inLanguage: ["en-US", "bn-BD"],
    },
    {
      "@type": "ItemList",
      "@id": "https://boostingagencyofficial.site/services#servicelist",
      name: "Boosting Agency BD E-Commerce Growth & Performance Marketing Services",
      numberOfItems: 17,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#social-ads",
            name: "Facebook & Instagram Ads (Meta Andromeda)",
            serviceType: "Social Media Advertising & Meta Andromeda AI Media Buying",
            url: "https://boostingagencyofficial.site/services#social-ads",
            image: "https://boostingagencyofficial.site/images/services/social-ads.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "Meta Andromeda & AI-driven full-funnel advertising combining broad targeting, creative variation, retargeting funnels, and Meta Pixel & CAPI setup.",
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#google-ads",
            name: "Google & TikTok Ads Management",
            serviceType: "Search, Display, Shopping, YouTube & TikTok Advertising",
            url: "https://boostingagencyofficial.site/services#google-ads",
            image: "https://boostingagencyofficial.site/images/services/google-ads.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "Google Search, Shopping, Display, Performance Max, YouTube, and TikTok conversion advertising with GTM & pixel attribution.",
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#seo",
            name: "Search Engine Optimization (SEO)",
            serviceType: "Technical, On-Page & Local SEO",
            url: "https://boostingagencyofficial.site/services#seo",
            image: "https://boostingagencyofficial.site/images/services/seo.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "Technical SEO audits, on-page optimization, keyword strategy, local SEO, and white-hat link building.",
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#web-design",
            name: "Web Design & Development",
            serviceType: "Custom Website, Landing Page & E-commerce Development",
            url: "https://boostingagencyofficial.site/services#web-design",
            image: "https://boostingagencyofficial.site/images/services/web-design.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "Responsive, conversion-optimized corporate websites, landing pages, and e-commerce platforms.",
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#strategy",
            name: "Digital Marketing Strategy",
            serviceType: "Multi-Channel Growth & Media Planning",
            url: "https://boostingagencyofficial.site/services#strategy",
            image: "https://boostingagencyofficial.site/images/services/strategy.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "Market analysis, audience segmentation, multi-channel campaign planning, and KPI tracking.",
          },
        },
        {
          "@type": "ListItem",
          position: 6,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#branding",
            name: "Branding & Visual Identity Design",
            serviceType: "Brand Identity, Logo & Creative Design",
            url: "https://boostingagencyofficial.site/services#branding",
            image: "https://boostingagencyofficial.site/images/services/branding.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "Logo design, brand guidelines, visual identity systems, and high-converting social media ad creatives.",
          },
        },
        {
          "@type": "ListItem",
          position: 7,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#content",
            name: "Content Marketing & Video Production",
            serviceType: "Video Production, Copywriting & Social Media Content",
            url: "https://boostingagencyofficial.site/services#content",
            image: "https://boostingagencyofficial.site/images/services/content.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "Blog articles, social media copywriting, video scripts, and brand storytelling.",
          },
        },
        {
          "@type": "ListItem",
          position: 8,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#ai-automation",
            name: "AI Automation & Smart Chatbots",
            serviceType: "Business AI Automation, Messenger & WhatsApp Chatbots",
            url: "https://boostingagencyofficial.site/services#ai-automation",
            image: "https://boostingagencyofficial.site/images/services/ai-automation.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "Automated Messenger and WhatsApp customer support chatbots, CRM integration, and workflow automation.",
          },
        },
        {
          "@type": "ListItem",
          position: 9,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#web-app",
            name: "Web App & Software Development",
            serviceType: "Custom SaaS, Dashboards & Full-Stack Web Applications",
            url: "https://boostingagencyofficial.site/services#web-app",
            image: "https://boostingagencyofficial.site/images/services/web-app.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "Custom Next.js and React web applications, SaaS platforms, client portals, and interactive business dashboards.",
          },
        },
        {
          "@type": "ListItem",
          position: 10,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#automation",
            name: "Business Process Automation",
            serviceType: "CRM Sync, n8n/Make Pipelines & Order Automation",
            url: "https://boostingagencyofficial.site/services#automation",
            image: "https://boostingagencyofficial.site/images/services/automation.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "End-to-end business process automation connecting CRM, ad leads, messaging alerts, Google Sheets, and order invoicing.",
          },
        },
        {
          "@type": "ListItem",
          position: 11,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#ai-agent",
            name: "AI Agent Build",
            serviceType: "Autonomous AI Sales & Support Agents",
            url: "https://boostingagencyofficial.site/services#ai-agent",
            image: "https://boostingagencyofficial.site/images/services/ai-agent.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "Intelligent AI sales and support agents fluent in English, Bangla, and Banglish for automated inquiry handling and booking.",
          },
        },
        {
          "@type": "ListItem",
          position: 12,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#lead-gen",
            name: "Lead Generation Campaigns",
            serviceType: "B2B & B2C Lead Funnels & Instant Forms",
            url: "https://boostingagencyofficial.site/services#lead-gen",
            image: "https://boostingagencyofficial.site/images/services/lead-gen.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "High-intent lead generation campaigns via Meta Instant Forms, Google Search Ads, and conversion-focused landing pages.",
          },
        },
        {
          "@type": "ListItem",
          position: 13,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#ecom-ads",
            name: "E-commerce Ads Scaling",
            serviceType: "Advantage+ Shopping & Dynamic Product Catalog Ads",
            url: "https://boostingagencyofficial.site/services#ecom-ads",
            image: "https://boostingagencyofficial.site/images/services/ecom-ads.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "ROAS-focused e-commerce scaling using Advantage+ Shopping, Dynamic Catalog Ads, and multi-stage retargeting funnels.",
          },
        },
        {
          "@type": "ListItem",
          position: 14,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#analytics",
            name: "Marketing Analytics & Server-Side Tracking",
            serviceType: "Server-Side Meta CAPI, sGTM, GA4 & Attribution",
            url: "https://boostingagencyofficial.site/services#analytics",
            image: "https://boostingagencyofficial.site/images/services/analytics.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "Server-Side Meta CAPI, server-side GTM (sGTM), Google Analytics 4 (GA4), event deduplication, and Looker Studio KPI dashboards.",
          },
        },
        {
          "@type": "ListItem",
          position: 15,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#creative-production",
            name: "Creative Production & Ad Optimization",
            serviceType: "Static Ads, Video Ads, UGC Strategy, Hooks & Creative Testing",
            url: "https://boostingagencyofficial.site/services#creative-production",
            image: "https://boostingagencyofficial.site/images/services/content.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "Static ad creatives, video ads, UGC-style ad strategy, hook & angle development, ad copywriting, and creative testing frameworks.",
          },
        },
        {
          "@type": "ListItem",
          position: 16,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#cod-courier-optimization",
            name: "COD, Courier & CRO Optimization",
            serviceType: "Conversion Rate Optimization, COD Verification & Courier Analytics",
            url: "https://boostingagencyofficial.site/services#cod-courier-optimization",
            image: "https://boostingagencyofficial.site/images/services/ecom-ads.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "Landing page CRO, COD order confirmation, fake order detection, courier performance analytics, delivery rate tuning, and RTO reduction.",
          },
        },
        {
          "@type": "ListItem",
          position: 17,
          item: {
            "@type": "Service",
            "@id": "https://boostingagencyofficial.site/services#profit-bi",
            name: "Profit & Business Intelligence",
            serviceType: "E-Commerce Net Profit Tracking, Courier/RTO Cost & LTV BI",
            url: "https://boostingagencyofficial.site/services#profit-bi",
            image: "https://boostingagencyofficial.site/images/services/analytics.webp",
            provider: { "@id": "https://boostingagencyofficial.site/#organization" },
            areaServed: ["BD", "Worldwide"],
            description:
              "Product-level profit analysis, net profit tracking, courier & return cost analysis, LTV, interactive profit calculator, and unified ROAS/CPA dashboards.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://boostingagencyofficial.site/services#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://boostingagencyofficial.site/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://boostingagencyofficial.site/services",
        },
      ],
    },
  ],
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        key="services-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesPageSchema) }}
      />
      {children}
    </>
  )
}
