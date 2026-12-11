"use client"

import Link from "next/link"
import Image from "next/image"
import { Facebook, MessageSquare, Phone, MapPin, Mail, Shield, Clock, ExternalLink } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { language, t } = useLanguage()
  const isEnglish = language === "en"

  const navigation = {
    services: [
      { name: t("facebookInstagramAds"), href: "/services#social-ads" },
      { name: t("googleAds"), href: "/services#google-ads" },
      { name: t("seoServices"), href: "/services#seo" },
      { name: isEnglish ? "Web Design & Web App" : "ওয়েব ডিজাইন ও ওয়েব অ্যাপ", href: "/services#web-app" },
      { name: isEnglish ? "AI Agent Build & Automation" : "এআই এজেন্ট বিল্ড ও অটোমেশন", href: "/services#ai-agent" },
      { name: isEnglish ? "E-commerce Ads Scaling & Analytics" : "ই-কমার্স অ্যাডস ও অ্যানালিটিক্স", href: "/services#ecom-ads" },
    ],
    company: [
      { name: t("about"), href: "/about" },
      { name: t("portfolio"), href: "/portfolio" },
      { name: t("blog"), href: "/blog" },
      { name: isEnglish ? "Careers" : "ক্যারিয়ার", href: "/contact" },
      { name: t("contact"), href: "/contact" },
      { name: "T&C", href: "/terms" },
      { name: "Mahaa Digital IT", href: "https://mahaadigitalit.site/", external: true },
    ],
    social: [
      { name: "Facebook", href: "https://www.facebook.com/boostingagencyofficial", icon: Facebook },
    ],
  }

  return (
    <footer className="gradient-dark text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <Image
                src="/icon.webp"
                alt="Boosting Agency BD Logo"
                width={44}
                height={44}
                loading="lazy"
                decoding="async"
                className="h-11 w-11 rounded-xl object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="text-2xl font-bold tracking-tight text-white">
                Boosting Agency BD
              </span>
            </Link>
            <p className="mt-4 text-sm text-slate-200 leading-relaxed">
              {t("footerDescription")}
            </p>
            <div className="mt-6 flex gap-4">
              {navigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-slate-200 hover:text-white transition-colors"
                >
                  <item.icon className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                  <span>{isEnglish ? "Follow on Facebook" : "ফেসবুকে ফলো করুন"}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide">{t("services")}</h3>
            <ul className="mt-4 space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-slate-300 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide">{t("company")}</h3>
            <ul className="mt-4 space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  {"external" in item && item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-cyan-300 hover:text-white transition-colors"
                    >
                      <span>{item.name}</span>
                      <ExternalLink className="h-3 w-3 opacity-80" />
                    </a>
                  ) : (
                    <Link href={item.href} className="text-sm text-slate-300 hover:text-white transition-colors">
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide">{t("contactUs")}</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a href="tel:+8801518961899" className="flex items-start gap-3 text-sm text-slate-300 hover:text-white transition-colors">
                  <Phone className="h-4 w-4 mt-0.5 shrink-0 text-cyan-400" />
                  +880 1518 961899
                </a>
              </li>
              <li>
                <a href="https://wa.me/8801518961899" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm text-slate-200 hover:text-white transition-colors font-medium">
                  <MessageSquare className="h-4 w-4 mt-0.5 shrink-0 text-emerald-400" />
                  <span>{isEnglish ? "WhatsApp: +880 1518 961899" : "হোয়াটসঅ্যাপ: +৮৮০ ১৫১৮ ৯৬১৮৯৯"}</span>
                </a>
              </li>
              <li>
                <a href="mailto:turjoy144@gmail.com" className="flex items-start gap-3 text-sm text-slate-300 hover:text-white transition-colors break-all">
                  <Mail className="h-4 w-4 mt-0.5 shrink-0 text-cyan-400" />
                  <span>turjoy144@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="https://signal.me/#p/+8801518961899" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-xs text-slate-400 hover:text-slate-200 transition-colors">
                  <Shield className="h-4 w-4 mt-0.5 shrink-0 text-slate-400" />
                  <span>{isEnglish ? "Signal: +880 1518 961899" : "সিগন্যাল: +৮৮০ ১৫১৮ ৯৬১৮৯৯"}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-slate-300">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-cyan-400" />
                  <span>{isEnglish ? "Mirpur, Dhaka-1216, Bangladesh" : "মিরপুর, ঢাকা-১২১৬, বাংলাদেশ"}</span>
                </div>
              </li>
              <li>
                <div className="flex items-start gap-3 text-xs text-slate-300">
                  <Clock className="h-4 w-4 mt-0.5 shrink-0 text-cyan-400" />
                  <span>{isEnglish ? "Sat–Thu: 9 AM – 6 PM | Fri: Closed (GMT+6)" : "শনি–বৃহঃ: সকাল ৯টা–সন্ধ্যা ৬টা | শুক্র: বন্ধ (GMT+6)"}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-center sm:text-left text-sm text-slate-300">
            &copy; {new Date().getFullYear()} Boosting Agency BD. {t("allRightsReserved")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm">
            <Link
              href="/terms"
              className="font-semibold text-cyan-400 hover:text-cyan-300 transition-colors underline-offset-4 hover:underline"
            >
              T&C
            </Link>
            <span className="text-slate-500">•</span>
            <Link
              href="/terms#privacy-policy-and-data-protection"
              className="text-slate-300 hover:text-white transition-colors"
            >
              {isEnglish ? "Privacy Policy" : "গোপনীয়তা নীতিমালা"}
            </Link>
            <span className="text-slate-500">•</span>
            <Link
              href="/terms#refund-and-balance-policy"
              className="text-slate-300 hover:text-white transition-colors"
            >
              {isEnglish ? "Refund Policy" : "রিফান্ড নীতিমালা"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
