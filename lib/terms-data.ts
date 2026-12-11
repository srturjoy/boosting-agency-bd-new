export interface TermSection {
  id: string
  title_en: string
  title_bn: string
  category: "terms" | "privacy" | "payment" | "compliance"
  summary_en: string
  summary_bn: string
  points_en: string[]
  points_bn: string[]
  badge?: {
    en: string
    bn: string
  }
}

export const termsAndConditionsData: TermSection[] = [
  {
    id: "acceptance-of-terms",
    title_en: "1. Acceptance of Terms & Agency Scope",
    title_bn: "১. শর্তাবলীর গ্রহণযোগ্যতা ও সেবার পরিধি",
    category: "terms",
    badge: { en: "Binding Agreement", bn: "বাধ্যতামূলক চুক্তি" },
    summary_en: "By hiring Boosting Agency BD, purchasing ad top-ups, depositing campaign spend, or engaging any of our digital marketing services, you enter into a legally binding agreement under these Terms & Conditions.",
    summary_bn: "বুস্টিং এজেন্সি বিডি-র যে কোনো সেবা গ্রহণ, অ্যাড বাজেট টপ-আপ, ক্যাম্পেইন বাজেট ডিপোজিট বা মার্কেটিং চুক্তি সম্পন্ন করার মাধ্যমে আপনি এই সকল শর্তাবলী ও নিয়মাবলীর সাথে সম্পূর্ণ একমত পোষণ করছেন।",
    points_en: [
      "Boosting Agency BD ('Agency', 'We', 'Us') provides Meta Ads (Facebook & Instagram), Google Marketing, YouTube & TikTok promotion, Server-Side Tracking (CAPI & GA4), SEO, and Custom Web Design.",
      "The Client ('You', 'Advertiser') agrees to provide accurate business details and authorized access necessary for the execution of agreed campaigns.",
      "These terms apply to all service packages, monthly retainers, custom enterprise contracts, and ad balance top-ups."
    ],
    points_bn: [
      "বুস্টিং এজেন্সি বিডি ('এজেন্সি', 'আমরা') মেটা (ফেসবুক ও ইনস্টাগ্রাম) বিজ্ঞাপন, গুগল বিজ্ঞাপন, ইউটিউব ও টিকটক প্রোমোশন, সার্ভার-সাইড ট্র্যাকিং (CAPI ও GA4), এসইও এবং কাস্টম ওয়েব ডিজাইন সেবা প্রদান করে।",
      "ক্লায়েন্ট ('আপনি', 'বিজ্ঞাপনদাতা') ক্যাম্পেইন সফলভাবে পরিচালনার জন্য প্রয়োজনীয় সঠিক ব্যবসায়িক তথ্য এবং অনুমোদিত এক্সেস প্রদানে সম্মত হন।",
      "এই শর্তাবলী সকল প্রকার সার্ভিস প্যাকেজ, মাসিক রিটেইনার, কাস্টম এন্টারপ্রাইজ চুক্তি এবং অ্যাড ব্যালেন্স টপ-আপের ক্ষেত্রে সমভাবে প্রযোজ্য।"
    ]
  },
  {
    id: "payment-and-dollar-rates",
    title_en: "2. Payment Policy, Rates & Advance Requirement",
    title_bn: "২. পেমেন্ট নীতিমালা, রেট ও অগ্রিম বাজেট পরিশোধ",
    category: "payment",
    badge: { en: "100% Prepaid Ads", bn: "১০০% প্রিপেইড বাজেট" },
    summary_en: "All advertising platform spend (Meta/Google ad spend) must be 100% prepaid before campaigns go live. Agency retainers and service charges are billed upfront.",
    summary_bn: "বিজ্ঞাপন খরচের বাজেট (অ্যাড স্পেন্ড) ক্যাম্পেইন লাইভ করার আগেই সম্পূর্ণ প্রিপেইড বা অগ্রিম পরিশোধ করতে হবে। এজেন্সির মাসিক রিটেইনার ফি-ও কাজের শুরুতে প্রদেয়।",
    points_en: [
      "Ad Spend Advance: Media ad budgets for Meta, Google, or TikTok must be paid in full prior to launch. We do not advance ad credit or run debt-based ad spend.",
      "Agency Retainer: Monthly management fees (standard ৳10,000/month or agreed package cost) must be paid at the start of each service cycle.",
      "Commercial USD Service Rate: Boosting Agency BD's dollar conversion rate (৳145/USD for managed campaigns, ৳135/USD for top-up only, ৳155/USD for special categories) is a dedicated commercial service rate covering payment gateway costs, dual-currency international card endorsement, and ad account maintenance. It is NOT the raw interbank currency exchange rate.",
      "Payment Channels: We accept bKash Merchant/Personal, Nagad, Rocket, Direct Bank Transfer (City Bank, BRAC Bank, Dutch-Bangla Bank), and Cash at our Mirpur office."
    ],
    points_bn: [
      "অ্যাড স্পেন্ড অগ্রিম পরিশোধ: মেটা, গুগল বা টিকটক বিজ্ঞাপনের প্ল্যাটফর্ম বাজেট ক্যাম্পেইন চালুর পূর্বেই শতভাগ পরিশোধ করতে হবে। বাকি বা বাকিতে বিজ্ঞাপন চালানো হয় না।",
      "এজেন্সি রিটেইনার ফি: মাসিক ম্যানেজমেন্ট ফি (স্ট্যান্ডার্ড ১০,০০০ টাকা/মাস বা চুক্তিকৃত প্যাকেজ ফি) প্রতি সার্ভিস মেয়াদের শুরুতে পরিশোধ করতে হবে।",
      "কমার্শিয়াল ডলার সার্ভিস রেট: বুস্টিং এজেন্সি বিডি-র ডলার রেট (ম্যানেজড ক্যাম্পেইনে ১৪৫ টাকা/ডলার, টপ-আপ অনলিতে ১৩৫ টাকা/ডলার, বিশেষ ক্যাটাগরিতে ১৫৫ টাকা/ডলার) একটি বাণিজ্যিক সার্ভিস রেট। এতে ডুয়াল কারেন্সি অ্যান্ডোর্সমেন্ট, কার্ড রক্ষণাবেক্ষণ ও গেটওয়ে চার্জ যুক্ত থাকে; এটি কেন্দ্রীয় ব্যাংকের সাধারণ ইন্টারব্যাংক রেট নয়।",
      "পেমেন্ট মাধ্যম: বিকাশ (মার্চেন্ট/পার্সোনাল), নগদ, রকেট, ব্যাংক ট্রান্সফার (সিটি ব্যাংক, ব্র্যাক ব্যাংক, ডাচ-বাংলা ব্যাংক) এবং মিরপুর অফিসে সরাসরি ক্যাশ গ্রহণযোগ্য।"
    ]
  },
  {
    id: "campaign-setup-and-timeline",
    title_en: "3. Campaign Launch Timeline & Asset Handover",
    title_bn: "৩. ক্যাম্পেইন চালুর সময়সীমা ও প্রয়োজনীয় তথ্য",
    category: "terms",
    badge: { en: "24-48 Hours Launch", bn: "২৪-৪৮ ঘণ্টায় লাইভ" },
    summary_en: "Campaign setup begins immediately once payment is cleared and full creative assets and account accesses are handed over by the client.",
    summary_bn: "পেমেন্ট নিশ্চিতকরণ এবং ক্লায়েন্টের কাছ থেকে পেজ/অ্যাকাউন্ট অ্যাক্সেস ও কন্টেন্ট পাওয়ার পর সাধারণত ২৪ থেকে ৪৮ কার্যঘণ্টার মধ্যে ক্যাম্পেইন লাইভ হয়।",
    points_en: [
      "Launch SLA: Most standard campaigns launch within 24 to 48 business hours after receiving verified budget and operational access.",
      "Required Assets: Facebook Page Partner Access / Business Manager invite, high-resolution product photos/videos, offer descriptions, website URL, and verified target audience preferences.",
      "Creative Approvals: Ad copy and graphics developed by our team are shared with the client for review prior to launching public ads.",
      "Delays due to Asset Deficits: The 24-48 hour launch timeline begins only when all necessary assets and permissions are fully submitted by the client."
    ],
    points_bn: [
      "ক্যাম্পেইন লাইভ টাইমলাইন: সমস্ত তথ্য, অ্যাক্সেস ও পেমেন্ট কনফার্মেশনের পর ২৪ থেকে ৪৮ কার্যঘণ্টার মধ্যে ক্যাম্পেইন সম্পূর্ণ সেটআপ হয়ে লাইভ হয়।",
      "প্রয়োজনীয় উপকরণ: ফেসবুক পেজ পার্টনার অ্যাক্সেস / বিজনেস ম্যানেজার ইনভাইট, মানসম্মত ছবি/ভিডিও, অফারের বিবরণ, ওয়েবসাইট লিংক এবং টার্গেটেড অডিয়েন্সের দিকনির্দেশনা।",
      "কনটেন্ট অনুমোদন: আমাদের টিম দ্বারা তৈরি অ্যাড কপি এবং গ্রাফিক্স ক্লায়েন্টের কাছে চূড়ান্ত অনুমোদনের জন্য উপস্থাপন করা হয়।",
      "বিলম্বের কারণ: ক্লায়েন্টের পক্ষ থেকে প্রয়োজনীয় অ্যাক্সেস বা কনটেন্ট দিতে দেরি হলে ক্যাম্পেইন লাইভ হওয়ার সময়সীমা সেই অনুযায়ী বৃদ্ধি পাবে।"
    ]
  },
  {
    id: "refund-and-balance-policy",
    title_en: "4. Refund, Campaign Pause & Balance Rollover Policy",
    title_bn: "৪. রিফান্ড, ক্যাম্পেইন বিরতি ও ব্যালেন্স রিফান্ড নীতিমালা",
    category: "payment",
    badge: { en: "100% Unspent Refund", bn: "১০০% অব্যবহৃত রিফান্ড" },
    summary_en: "100% of any unspent ad budget on Meta or Google is fully refundable or can be paused and kept as store credit. Agency strategic service fees are non-refundable once work has commenced.",
    summary_bn: "প্ল্যাটফর্মে অব্যবহৃত যে কোনো বিজ্ঞাপন বাজেট ১০০% ফেরতযোগ্য অথবা পরবর্তী ক্যাম্পেইনের জন্য জমা রাখা যাবে। তবে সম্পাদিত স্ট্র্যাটেজি ও সার্ভিস ফি ফেরতযোগ্য নয়।",
    points_en: [
      "Unspent Ad Spend Refund: If you decide to cancel or pause your campaigns, 100% of the remaining unspent platform dollar/BDT budget will be refunded to your designated bank/bKash account within 3 to 5 business days upon written request.",
      "Non-Refundable Agency Fees: Strategic market research, audience structuring, pixel/CAPI technical setup, and custom ad creatives already completed by our team cannot be refunded once work has commenced.",
      "Pause & Resume Anytime: You can pause campaigns at any point. Your remaining balance stays strictly protected and can be resumed whenever you choose.",
      "Platform Account Restrictions: If Meta or Google restricts an ad account or page due to client-supplied prohibited content, any unspent ad budget remains 100% intact, but completed service work is non-refundable."
    ],
    points_bn: [
      "অব্যবহৃত অ্যাড বাজেট রিফান্ড: ক্যাম্পেইন বন্ধ করতে চাইলে প্ল্যাটফর্মে খরচ না হওয়া বাকি ডলার/টাকার সম্পূর্ণ বাজেট ৩ থেকে ৫ কার্যদিবসের মধ্যে আপনার ব্যাংক বা বিকাশ অ্যাকাউন্টে ফেরত দেওয়া হবে।",
      "অফেরতযোগ্য সার্ভিস ফি: স্ট্র্যাটেজি প্ল্যানিং, অডিয়েন্স রিসার্চ, পিক্সেল/CAPI টেকনিক্যাল সেটআপ এবং ক্রিয়েটিভ তৈরির কাজ শুরু হয়ে গেলে এজেন্সির সার্ভিস চার্জ ফেরতযোগ্য নয়।",
      "যেকোনো সময় পজ ও রিজিউম: আপনি ইচ্ছে করলেই ক্যাম্পেইন সাময়িক বন্ধ রাখতে পারেন। আপনার অবশিষ্ট ব্যালেন্স সম্পূর্ণ সুরক্ষিত থাকবে এবং পরবর্তী যেকোনো সময় তা ব্যবহার করা যাবে।",
      "প্ল্যাটফর্ম রেস্ট্রিকশন পলিসি: ক্লায়েন্টের নিষিদ্ধ পণ্য বা ফেসবুক/গুগলের পলিসি লঙ্ঘনের কারণে অ্যাকাউন্ট সাময়িক ব্লক হলে অব্যবহৃত বিজ্ঞাপন বাজেট ফেরতযোগ্য, কিন্তু এজেন্সির সেটআপ ফি ফেরত হয় না।"
    ]
  },
  {
    id: "ad-content-compliance",
    title_en: "5. Content Guidelines & Prohibited Categories",
    title_bn: "৫. বিজ্ঞাপনের কন্টেন্ট নীতিমালা ও নিষিদ্ধ পণ্য",
    category: "compliance",
    badge: { en: "Meta & Google Standards", bn: "প্ল্যাটফর্ম নীতিমালা" },
    summary_en: "All advertising must adhere strictly to Meta Advertising Standards, Google Ads Policies, TikTok Policies, and the laws of Bangladesh.",
    summary_bn: "সকল বিজ্ঞাপনী কনটেন্টকে মেটা অ্যাড পলিসি, গুগল পলিসি এবং বাংলাদেশের প্রচলিত ডিজিটাল আইনের সাথে সামঞ্জস্যপূর্ণ হতে হবে।",
    points_en: [
      "Strictly Prohibited Goods: We will NOT run campaigns for illegal narcotics, unauthorized weapons, counterfeit currency, adult content, fraudulent get-rich-quick schemes, or deceptive lottery promotions.",
      "Regulated & Permitted Categories: Permitted herbal products, supplements, or gaming/betting are subject to verified platform compliance and a specialized commercial dollar rate (৳155/USD).",
      "Client Truthfulness Guarantee: The client guarantees that all product claims, discounts, licenses, and marketing representations are authentic and truthful.",
      "Right to Refuse: Boosting Agency BD reserves the right to decline or terminate campaigns that promote hate speech, defamation, political unrest, or fraudulent activities."
    ],
    points_bn: [
      "সম্পূর্ণ নিষিদ্ধ পণ্য: অবৈধ মাদক, নকল কারেন্সি, অস্ত্র, অ্যাডাল্ট বা অশ্লীল সামগ্রী, ভুয়া লটারি বা প্রতারণামূলক স্কিমের কোনো বিজ্ঞাপন পরিচালনা করা হয় না।",
      "অনুমোদিত বিশেষ ক্যাটাগরি: অনুমোদিত ভেষজ/হার্বাল বা গেমিং ক্যাম্পেইনের ক্ষেত্রে প্ল্যাটফর্মের কঠোর যাচাই-বাছাই ও বিশেষ ডলার সার্ভিস রেট (১৫৫ টাকা/ডলার) প্রযোজ্য।",
      "সঠিক তথ্যের নিশ্চয়তা: ক্লায়েন্ট নিশ্চিত করবেন যে বিজ্ঞাপনে প্রচারিত অফার, মূল্যছাড় এবং পণ্যের বিবরণ ১০০% খাঁটি ও বৈধ।",
      "প্রত্যাখ্যানের অধিকার: মানহানিকর, উস্কানিমূলক, রাজনৈতিক অপপ্রচার বা গ্রাহক প্রতারণামূলক কোনো ক্যাম্পেইন বুস্টিং এজেন্সি বিডি প্রত্যাখ্যান করার পূর্ণ অধিকার রাখে।"
    ]
  },
  {
    id: "performance-disclaimer",
    title_en: "6. Performance Disclaimer & Realistic ROI",
    title_bn: "৬. পারফরম্যান্স ডিসক্লেইমার ও বিক্রয়ের নিশ্চয়তা",
    category: "terms",
    badge: { en: "Transparent Delivery", bn: "স্বচ্ছ ডেলিভারি" },
    summary_en: "We guarantee expert-level campaign setup, audience targeting, and data-driven ad optimization. Final sales and revenue depend on client product quality, pricing, and customer service.",
    summary_bn: "আমরা প্রফেশনাল ক্যাম্পেইন সেটআপ, নিখুঁত অডিয়েন্স টার্গেটিং এবং সর্বোচ্চ অপ্টিমাইজেশনের নিশ্চয়তা দিই। তবে চূড়ান্ত বিক্রয় নির্ভর করে ক্লায়েন্টের পণ্যের মান, মূল্য ও কাস্টমার রেসপন্সের উপর।",
    points_en: [
      "Our Commitment: Boosting Agency BD guarantees professional campaign structuring, precise demographic/interest targeting, pixel and conversion event tracking, and daily budget optimization.",
      "Conversion Variables: Ultimate purchase conversions depend on factors outside agency control: product pricing, market competition, delivery speed, customer inquiry response speed, checkout UX, and client reputation.",
      "No False Guarantees: We do not offer unrealistic promises such as 'guaranteed 100 sales per day'. We provide data-backed advertising that delivers the highest possible return on ad spend (ROAS) based on real market performance.",
      "Transparent Reporting: Clients receive full transparency on reach, impressions, link clicks, cost per result, and conversion data directly from ad manager dashboards."
    ],
    points_bn: [
      "আমাদের দায়িত্ব: বুস্টিং এজেন্সি বিডি সঠিক অডিয়েন্স সিলেকশন, ক্রিয়েটিভ টেস্টিং, কনভার্সন ট্র্যাকিং এবং সর্বোচ্চ কম খরচে সর্বোচ্চ রিচ ও লিড আনার নিশ্চয়তা দেয়।",
      "বিক্রয়ের শর্তাবলী: চূড়ান্ত সেলস ক্লায়েন্টের পণ্যের কোয়ালিটি, প্রাইসিং, ইনবক্সে দ্রুত মেসেজের রিপ্লাই দেওয়া এবং ক্যাশ অন ডেলিভারি সেবার সক্ষমতার উপর সরাসরি নির্ভরশীল।",
      "অবাস্তব প্রতিশ্রুতির অনুপস্থিতি: আমরা কোনো ভুয়া প্রতিশ্রুতি (যেমন: 'একদিনেই কোটি টাকার সেল') দিই না। আমরা ডেটা অ্যানালাইসিসের মাধ্যমে বাস্তবসম্মত সর্বোচ্চ ROAS এনে দিতে কাজ করি।",
      "স্বচ্ছ রিপোর্ট: অ্যাড ম্যানেজারের রিয়েল-টাইম ডাটা, রিচ, ইমপ্রেশন, ক্লিক ও পার-রেজাল্ট খরচের স্বচ্ছ রিপোর্ট ক্লায়েন্টকে প্রদান করা হয়।"
    ]
  },
  {
    id: "privacy-policy-and-data-protection",
    title_en: "7. Privacy Policy & Confidentiality",
    title_bn: "৭. গোপনীয়তা নীতিমালা ও ক্লায়েন্ট তথ্যের নিরাপত্তা",
    category: "privacy",
    badge: { en: "Strict NDA & Security", bn: "কঠোর তথ্য নিরাপত্তা" },
    summary_en: "Boosting Agency BD maintains absolute confidentiality regarding your customer records, lead data, sales metrics, and business strategies. We never sell or share your data.",
    summary_bn: "বুস্টিং এজেন্সি বিডি গ্রাহকদের যাবতীয় সেলস ডাটা, কাস্টমার লিড তালিকা ও ব্যবসায়িক কৌশলের সর্বোচ্চ গোপনীয়তা রক্ষা করে। আমরা কোনো তথ্য তৃতীয় পক্ষের সাথে শেয়ার করি না।",
    points_en: [
      "Data Collection: We collect only necessary business information: contact details, Facebook Page URLs, ad creatives, billing receipts, and analytics data required to run your campaigns.",
      "Zero Third-Party Sharing: Your customer databases, leads, sales numbers, and retargeting custom audiences are strictly protected under non-disclosure. We never sell, rent, or share your proprietary data with competitors or third parties.",
      "Pixel & Tracking Privacy: Tracking technologies (Meta Pixel, Google Tag Manager, GA4, CAPI) are deployed strictly to measure campaign efficiency in accordance with modern cookie compliance and data protection guidelines.",
      "Account Access Security: We utilize official Facebook Partner Business Manager access whenever possible so clients retain 100% administrative control over their digital assets at all times."
    ],
    points_bn: [
      "তথ্য সংগ্রহের ক্ষেত্র: ক্যাম্পেইন পরিচালনার জন্য কেবল প্রয়োজনীয় ব্যবসায়িক তথ্য (নাম, ফোন, পেজ লিংক, অ্যাড কনটেন্ট, ইনভয়েস এবং ট্র্যাকিং ডাটা) সংগ্রহ করা হয়।",
      "কোনো তথ্য হস্তান্তর নয়: আপনার কাস্টমার ডাটাবেস, ইনবক্স লিড, সেলস রেভিনিউ বা অডিয়েন্স ডাটা কোনো অবস্থাতেই তৃতীয় পক্ষ বা অন্য কোনো ব্যবসায়িক প্রতিদ্বন্দীর কাছে প্রকাশ করা হয় না।",
      "ট্র্যাকিং ও পিক্সেল নিরাপত্তা: মেটা পিক্সেল, গুগল ট্যাগ ম্যানেজার ও CAPI ট্র্যাকিং কোড আন্তর্জাতিক গোপনীয়তা বিধিমালা মেনে সম্পূর্ণ নিরাপদ ও সুরক্ষিত উপায়ে বসানো হয়।",
      "অ্যাকাউন্টের মালিকানা: আমরা অফিশিয়াল বিজনেস পার্টনার অ্যাক্সেসের মাধ্যমে কাজ করি, ফলে ক্লায়েন্টের নিজস্ব পেজ ও সম্পদের পূর্ণ মালিকানা সর্বদাই ক্লায়েন্টের হাতে সংরক্ষিত থাকে।"
    ]
  },
  {
    id: "limitation-of-liability",
    title_en: "8. Limitation of Liability & Force Majeure",
    title_bn: "৮. দায়বদ্ধতার সীমাবদ্ধতা ও অপ্রত্যাশিত পরিস্থিতি",
    category: "compliance",
    badge: { en: "Legal Protection", bn: "আইনি সুরক্ষা" },
    summary_en: "Agency liability is strictly limited to the value of agency service fees paid. We are not liable for third-party platform algorithm updates or national internet interruptions.",
    summary_bn: "এজেন্সির দায়বদ্ধতা শুধুমাত্র গৃহীত সার্ভিস চার্জের সীমার মধ্যে সীমাবদ্ধ। আন্তর্জাতিক প্ল্যাটফর্মের সার্ভার ডাউন বা জাতীয় ইন্টারনেট বিঘ্নতার ক্ষেত্রে এজেন্সি দায়ী নয়।",
    points_en: [
      "Platform Algorithmic Shifts: Meta, Google, and TikTok update their ad auction algorithms and review systems frequently. The agency is not liable for platform-wide outages, unexpected account verification flags, or policy overhauls imposed by tech giants.",
      "Force Majeure: Neither party shall be held liable for failure to deliver services during events beyond reasonable control, including nationwide internet blackouts, natural disasters, telecommunications outages, or government-mandated digital curfews.",
      "Liability Cap: Under no circumstances shall Boosting Agency BD's financial liability exceed the specific agency service management fee received from the client for the disputed billing cycle."
    ],
    points_bn: [
      "প্ল্যাটফর্ম অ্যালগরিদম পরিবর্তন: মেটা, গুগল বা টিকটকের নিজস্ব সার্ভার ডাউন, হঠাৎ সিস্টেম রিভিউ বা প্ল্যাটফর্মের নীতিগত পরিবর্তনের জন্য এজেন্সি দায়ী থাকবে না।",
      "অপ্রত্যাশিত পরিস্থিতি (Force Majeure): দেশব্যাপী ইন্টারনেট ব্ল্যাকআউট, সরকারি বিধিনিষেধ, প্রাকৃতিক দুর্যোগ বা টেলিকমিউনিকেশন বিভ্রাটের কারণে সেবা সাময়িক ব্যাহত হলে উভয় পক্ষ দায়মুক্ত থাকবে।",
      "সর্বোচ্চ ক্ষতিপূরণ সীমা: যে কোনো বিরোধের ক্ষেত্রে বুস্টিং এজেন্সি বিডি-র আর্থিক দায়বদ্ধতার সর্বোচ্চ সীমা সংশ্লিষ্ট মেয়াদের জন্য ক্লায়েন্টের পরিশোধিত এজেন্সি সার্ভিস ফি-র সমান হবে।"
    ]
  },
  {
    id: "governing-law-and-contact",
    title_en: "9. Governing Law, Termination & Dispute Resolution",
    title_bn: "৯. প্রচলিত আইন, চুক্তি বাতিল ও বিরোধ নিষ্পত্তি",
    category: "compliance",
    badge: { en: "Dhaka Jurisdiction", bn: "ঢাকা জুরিসডিকশন" },
    summary_en: "These Terms are governed by the laws of the People's Republic of Bangladesh. Disputes are resolved amicably through mutual consultation or in Dhaka courts.",
    summary_bn: "এই সকল শর্তাবলী গণপ্রজাতন্ত্রী বাংলাদেশের প্রচলিত আইনের অধীনে পরিচালিত। যে কোনো বিরোধ পারস্পরিক সমঝোতা বা ঢাকার আদালতের মাধ্যমে নিষ্পত্তি হবে।",
    points_en: [
      "Termination Notice: Either party may terminate a monthly ongoing service by providing written notice via Signal (+880 1518 961899) or email (turjoy144@gmail.com).",
      "Jurisdiction: These terms and policies are construed under the laws of Bangladesh. Any unresolved disputes fall under the jurisdiction of competent courts in Dhaka, Bangladesh.",
      "Official Grievance Contact: For any billing, privacy, or policy inquiries, please contact Boosting Agency BD via Signal (+880 1518 961899), email (turjoy144@gmail.com), or phone (+880 1518 961899).",
      "Physical Office: Mirpur, Dhaka-1216, Bangladesh (Sat – Thu, 9:00 AM – 6:00 PM; Friday: Closed, Asia/Dhaka GMT+6)."
    ],
    points_bn: [
      "চুক্তি সমাপ্তি নোটিশ: মাসিক সার্ভিসের ক্ষেত্রে যে কোনো পক্ষ অফিশিয়াল সিগন্যাল (+৮৮০ ১৫১৮ ৯৬১৮৯৯) বা ইমেইল (turjoy144@gmail.com)-এ লিখিতভাবে জানিয়ে সেবা বন্ধ করতে পারবেন।",
      "আইনি এখতিয়ার: এই শর্তাবলী বাংলাদেশের প্রচলিত আইন অনুযায়ী ব্যাখ্যা করা হবে এবং যে কোনো আইনি বিষয়ের সমাধান ঢাকা আদালতের আওতাধীন থাকবে।",
      "অফিশিয়াল যোগাযোগের ঠিকানা: পলিসি বা বিলিং সংক্রান্ত যে কোনো তথ্যের জন্য বুস্টিং এজেন্সি বিডি-র অফিশিয়াল সিগন্যাল (+৮৮০ ১৫১৮ ৯৬১৮৯৯), ইমেইল (turjoy144@gmail.com) বা ফোনে যোগাযোগ করুন।",
      "অফিসের ঠিকানা: মিরপুর, ঢাকা-১২১৬, বাংলাদেশ (শনি–বৃহস্পতি সকাল ৯:০০–সন্ধ্যা ৬:০০; শুক্রবার বন্ধ, Asia/Dhaka GMT+6)।"
    ]
  },
  {
    id: "anti-fraud-and-deceptive-advertising-policy",
    title_en: "10. Anti-Fraud, Scam & Deceptive Advertising Policy",
    title_bn: "১০. প্রতারণা-বিরোধী, স্ক্যাম ও বিভ্রান্তিকর বিজ্ঞাপন নীতিমালা",
    category: "compliance",
    badge: { en: "Zero Tolerance Policy", bn: "জিরো টলারেন্স নীতি" },
    summary_en: "Zero Tolerance for Fraudulent Activities: Boosting Agency BD maintains a strict zero-tolerance policy toward fraudulent, deceptive, misleading, or suspicious advertising activities. Clients must not use our advertising services, payment facilities, advertising accounts, or business infrastructure to promote, facilitate, or support any fraudulent activity.",
    summary_bn: "প্রতারণামূলক কার্যক্রমের বিরুদ্ধে জিরো টলারেন্স: বুস্টিং এজেন্সি বিডি যেকোনো ধরনের প্রতারণামূলক, বিভ্রান্তিকর বা সন্দেহজনক বিজ্ঞাপন কার্যক্রমের বিরুদ্ধে কঠোর জিরো-টলারেন্স নীতি অনুসরণ করে। আমাদের সেবা, পেমেন্ট সুবিধা বা বিজ্ঞাপন অ্যাকাউন্ট ব্যবহার করে কোনো প্রতারণামূলক কাজ করা যাবে না।",
    points_en: [
      "Prohibited Financial Schemes: Fake investment schemes, Ponzi schemes, pyramid schemes, and fraudulent financial opportunities are strictly prohibited.",
      "Prohibited Employment & Visa Scams: Fake job circulars, employment scams, visa fraud, and misleading recruitment advertisements are strictly prohibited.",
      "Prohibited E-Commerce Fraud: Fake e-commerce stores, counterfeit products, fraudulent product offers, and deceptive sales campaigns are strictly prohibited.",
      "Prohibited Cyber & Identity Fraud: Phishing websites, identity theft, impersonation, unauthorized fundraising, and financial scams are strictly prohibited.",
      "Prohibited Deceptive Claims: Fake testimonials, fabricated reviews, misleading discounts, false product claims, and any advertising activity intended to deceive, exploit, or financially harm individuals or businesses are strictly prohibited.",
      "Client Responsibility: Every client is responsible for ensuring that their business, products, services, landing pages, payment methods, and advertising claims are genuine, lawful, and verifiable."
    ],
    points_bn: [
      "নিষিদ্ধ আর্থিক স্কিম: ভুয়া ইনভেস্টমেন্ট স্কিম, পনজি স্কিম, পিরামিড স্কিম এবং প্রতারণামূলক আর্থিক সুযোগের প্রচার সম্পূর্ণ নিষিদ্ধ।",
      "নিষিদ্ধ চাকরি ও ভিসা প্রতারণা: ভুয়া চাকরির সার্কুলার, নিয়োগ স্ক্যাম, ভিসা জালিয়াতি এবং বিভ্রান্তিকর নিয়োগ বিজ্ঞাপন সম্পূর্ণ নিষিদ্ধ।",
      "নিষিদ্ধ ই-কমার্স জালিয়াতি: ভুয়া ই-কমার্স স্টোর, নকল পণ্য, প্রতারণামূলক পণ্যের অফার এবং বিভ্রান্তিকর সেলস ক্যাম্পেইন সম্পূর্ণ নিষিদ্ধ।",
      "নিষিদ্ধ সাইবার ও পরিচয় প্রতারণা: ফিশিং ওয়েবসাইট, পরিচয় চুরি, ছদ্মবেশ ধারণ, অনুমোদনহীন তহবিল সংগ্রহ এবং আর্থিক স্ক্যাম সম্পূর্ণ নিষিদ্ধ।",
      "নিষিদ্ধ মিথ্যা দাবি: ভুয়া টেস্টিমোনিয়াল, বানোয়াট রিভিউ, বিভ্রান্তিকর ডিসকাউন্ট, মিথ্যা পণ্যের দাবি এবং ব্যক্তি বা প্রতিষ্ঠানের আর্থিক ক্ষতি বা প্রতারণার উদ্দেশ্যে পরিচালিত যেকোনো বিজ্ঞাপন সম্পূর্ণ নিষিদ্ধ।",
      "ক্লায়েন্টের দায়িত্ব: প্রতিটি ক্লায়েন্ট নিশ্চিত করবেন যে তাদের ব্যবসা, পণ্য, সেবা, ল্যান্ডিং পেজ, পেমেন্ট মাধ্যম এবং বিজ্ঞাপনের দাবিগুলো প্রকৃত, বৈধ এবং যাচাইযোগ্য।"
    ]
  },
  {
    id: "restricted-advertising-categories-verification",
    title_en: "11. Restricted Advertising Categories & Special Verification",
    title_bn: "১১. সীমাবদ্ধ বিজ্ঞাপন ক্যাটাগরি ও বিশেষ যাচাইকরণ",
    category: "compliance",
    badge: { en: "High-Risk Verification", bn: "বিশেষ যাচাইকরণ" },
    summary_en: "High-Risk and Regulated Advertising Categories: Boosting Agency BD reserves the right to reject, restrict, suspend, or request additional verification for advertising campaigns involving high-risk or regulated industries.",
    summary_bn: "উচ্চ-ঝুঁকিপূর্ণ ও নিয়ন্ত্রিত বিজ্ঞাপন ক্যাটাগরি: বুস্টিং এজেন্সি বিডি উচ্চ-ঝুঁকিপূর্ণ বা নিয়ন্ত্রিত শিল্পের বিজ্ঞাপন ক্যাম্পেইন প্রত্যাখ্যান, সীমাবদ্ধ, স্থগিত অথবা অতিরিক্ত যাচাইকরণের অনুরোধ করার পূর্ণ অধিকার সংরক্ষণ করে।",
    points_en: [
      "Gambling & Betting: Online betting, gambling, casino, sports betting, and unauthorized gaming platforms.",
      "Unverified Health & Herbal Products: Suspicious herbal medicines, unauthorized supplements, unverified healthcare products, and misleading medical claims.",
      "Unlicensed Financial & Crypto Promotions: Unlicensed financial services, investment platforms, loan schemes, and cryptocurrency-related promotions where restricted by applicable law or platform policy.",
      "Prohibited Goods & Adult Services: Adult services, prohibited products, illegal pharmaceuticals, and restricted substances, as well as any product, service, or business category prohibited by applicable laws or advertising platform policies.",
      "Important Verification Requirement: No campaign in a restricted category will be accepted merely because a client requests advertising services. Relevant business registration, regulatory approvals, product authorization, and other supporting documents may be required.",
      "Legal & Platform Compliance: All campaigns remain subject to applicable Bangladesh laws and Meta, Google, TikTok, and other relevant advertising platform policies."
    ],
    points_bn: [
      "জুয়া ও বেটিং প্ল্যাটফর্ম: অনলাইন বেটিং, জুয়া, ক্যাসিনো, স্পোর্টস বেটিং এবং অননুমোদিত গেমিং প্ল্যাটফর্ম।",
      "অননুমোদিত স্বাস্থ্য ও ভেষজ পণ্য: সন্দেহজনক ভেষজ ওষুধ, অননুমোদিত সাপ্লিমেন্ট, যাচাইবিহীন স্বাস্থ্যসেবা পণ্য এবং বিভ্রান্তিকর চিকিৎসা দাবি।",
      "লাইসেন্সবিহীন আর্থিক ও ক্রিপ্টো প্রচার: প্রযোজ্য আইন বা প্ল্যাটফর্ম নীতিমালায় সীমাবদ্ধ লাইসেন্সবিহীন আর্থিক সেবা, বিনিয়োগ প্ল্যাটফর্ম, ঋণ প্রকল্প এবং ক্রিপ্টোকারেন্সি-সংক্রান্ত প্রচার।",
      "নিষিদ্ধ পণ্য ও অ্যাডাল্ট সেবা: অ্যাডাল্ট সার্ভিস, নিষিদ্ধ পণ্য, অবৈধ ফার্মাসিউটিক্যালস, নিয়ন্ত্রিত দ্রব্য এবং প্রযোজ্য আইন বা বিজ্ঞাপন প্ল্যাটফর্মের নীতিমালায় নিষিদ্ধ যেকোনো পণ্য, সেবা বা ব্যবসা।",
      "গুরুত্বপূর্ণ যাচাইকরণ শর্ত: কেবল ক্লায়েন্ট অনুরোধ করলেই কোনো সীমাবদ্ধ ক্যাটাগরির ক্যাম্পেইন গ্রহণ করা হবে না। প্রাসঙ্গিক ব্যবসায়িক নিবন্ধন, নিয়ন্ত্রক অনুমোদন, পণ্যের বৈধতা সনদ এবং সহায়ক নথিপত্র প্রয়োজন হতে পারে।",
      "আইন ও প্ল্যাটফর্ম কমপ্লায়েন্স: সকল ক্যাম্পেইন বাংলাদেশের প্রচলিত আইন এবং মেটা, গুগল, টিকটক ও অন্যান্য প্রাসঙ্গিক বিজ্ঞাপন প্ল্যাটফর্মের নীতিমালার অধীন থাকবে।"
    ]
  },
  {
    id: "suspicious-transactions-and-fund-hold-policy",
    title_en: "12. Suspicious Transactions, Financial Fraud & Fund-Hold Policy",
    title_bn: "১২. সন্দেহজনক লেনদেন, আর্থিক প্রতারণা ও ফান্ড-হোল্ড নীতিমালা",
    category: "payment",
    badge: { en: "Verification & Settlement", bn: "যাচাই ও নিষ্পত্তি" },
    summary_en: "Right to Suspend Services and Temporarily Hold Funds: If Boosting Agency BD identifies reasonable grounds to suspect fraudulent activity, suspicious payment transactions, unauthorized fund transfers, payment manipulation, or misuse of agency advertising facilities, the Agency reserves the right to take precautionary measures.",
    summary_bn: "সেবা স্থগিত ও সাময়িক ফান্ড হোল্ড করার অধিকার: প্রতারণামূলক কার্যক্রম, সন্দেহজনক পেমেন্ট লেনদেন, অননুমোদিত ফান্ড ট্রান্সফার বা এজেন্সির বিজ্ঞাপন সুবিধার অপব্যবহারের যুক্তিসঙ্গত কারণ পাওয়া গেলে বুস্টিং এজেন্সি বিডি সতর্কতামূলক ব্যবস্থা গ্রহণের অধিকার সংরক্ষণ করে।",
    points_en: [
      "Precautionary Campaign & Access Controls: Temporarily suspending the relevant advertising campaign or service and restricting access to relevant agency services and payment facilities.",
      "Temporary Fund Hold: Temporarily placing the disputed or reasonably related funds on hold while verification is conducted.",
      "Verification Documentation & Evidence Preservation: Requesting valid identity documents, business registration, payment receipts, transaction records, product information, and other supporting evidence, while preserving relevant communications, transaction records, campaign information, and other available evidence.",
      "Verification & Fund Settlement: Any temporary fund hold must be reasonably related to the suspected transaction or dispute and handled in accordance with applicable laws and contractual obligations. The Agency will review available evidence and, where appropriate, communicate with the client regarding verification and settlement.",
      "Fair Settlement Guarantee: Funds will not be treated as automatically forfeited or transferred to the Agency merely because a suspicion has arisen. Refunds, releases, or other lawful settlements will be handled based on the verification outcome, applicable legal requirements, and any lawful instructions from competent authorities."
    ],
    points_bn: [
      "সতর্কতামূলক ক্যাম্পেইন ও অ্যাক্সেস নিয়ন্ত্রণ: সংশ্লিষ্ট বিজ্ঞাপন ক্যাম্পেইন বা সেবা সাময়িকভাবে স্থগিত করা এবং প্রাসঙ্গিক এজেন্সি সেবা ও পেমেন্ট সুবিধায় অ্যাক্সেস সীমাবদ্ধ করা।",
      "সাময়িক ফান্ড হোল্ড: যাচাইকরণ প্রক্রিয়া চলাকালীন বিতর্কিত বা যুক্তিসঙ্গতভাবে সংশ্লিষ্ট তহবিল সাময়িকভাবে হোল্ড বা স্থগিত রাখা।",
      "নথিপত্র যাচাই ও প্রমাণ সংরক্ষণ: বৈধ পরিচয়পত্র, ব্যবসায়িক নিবন্ধন, পেমেন্ট রসিদ, লেনদেনের রেকর্ড ও পণ্যের তথ্য চাওয়া এবং সংশ্লিষ্ট যোগাযোগ, লেনদেন ও ক্যাম্পেইন তথ্য প্রমাণ হিসেবে সংরক্ষণ করা।",
      "যাচাই ও ফান্ড নিষ্পত্তি: যেকোনো সাময়িক ফান্ড হোল্ড সন্দেহজনক লেনদেন বা বিরোধের সাথে যুক্তিসঙ্গতভাবে সম্পর্কিত হতে হবে এবং প্রচলিত আইন ও চুক্তি অনুযায়ী পরিচালিত হবে। এজেন্সি প্রাপ্ত প্রমাণ পর্যালোচনা করে প্রয়োজন অনুযায়ী ক্লায়েন্টের সাথে যোগাযোগ করবে।",
      "ন্যায্য নিষ্পত্তি নিশ্চয়তা: কেবল সন্দেহ তৈরি হওয়ার কারণে কোনো অর্থ স্বয়ংক্রিয়ভাবে বাজেয়াপ্ত বা এজেন্সির নামে স্থানান্তরিত বলে গণ্য হবে না। যাচাইয়ের ফলাফল, আইনি বাধ্যবাধকতা এবং যথাযথ কর্তৃপক্ষের বৈধ নির্দেশনা অনুযায়ী রিফান্ড, রিলিজ বা আইনি নিষ্পত্তি সম্পন্ন হবে।"
    ]
  },
  {
    id: "investigation-cooperation-and-legal-action",
    title_en: "13. Investigation Cooperation & Legal Action",
    title_bn: "১৩. তদন্তে সহযোগিতা ও আইনি ব্যবস্থা",
    category: "compliance",
    badge: { en: "Law Enforcement Cooperation", bn: "আইনি সহযোগিতা" },
    summary_en: "Cooperation with Law Enforcement Authorities: Where credible evidence or reasonable grounds indicate potential fraud, financial crime, cybercrime, or other unlawful activities, Boosting Agency BD reserves the right to preserve evidence, report to competent authorities, and seek appropriate legal remedies.",
    summary_bn: "আইনশৃঙ্খলা রক্ষাকারী বাহিনীর সাথে সহযোগিতা: বিশ্বাসযোগ্য প্রমাণ বা যুক্তিসঙ্গত কারণে সম্ভাব্য প্রতারণা, আর্থিক অপরাধ, সাইবার অপরাধ বা বেআইনি কার্যক্রমের ইঙ্গিত পাওয়া গেলে বুস্টিং এজেন্সি বিডি প্রমাণ সংরক্ষণ, কর্তৃপক্ষের কাছে রিপোর্ট এবং আইনি ব্যবস্থা গ্রহণের অধিকার রাখে।",
    points_en: [
      "Evidence Preservation: Preserve relevant transaction records, payment information, screenshots, advertisements, URLs, communications, and other available evidence.",
      "Reporting to Competent Authorities: Submit complaints or reports to the appropriate Cyber Crime Investigation Units, law enforcement agencies, financial institutions, and other competent authorities, and provide relevant information and supporting documents when lawfully requested or required.",
      "Legal Remedies under Bangladesh Law: Seek appropriate legal remedies under the applicable laws of the People's Republic of Bangladesh.",
      "Digital Asset Investigation & Non-Interference: Where necessary, the Agency may request an investigation into the relevant Facebook pages, websites, business identities, payment accounts, telephone numbers, and associated digital activities. The Agency will cooperate with lawful investigation procedures and will not interfere with any official investigation.",
      "Client Acknowledgment: Clients acknowledge that suspected fraudulent or illegal activities may result in service suspension, payment verification, reporting to competent authorities, and appropriate legal proceedings."
    ],
    points_bn: [
      "প্রমাণ সংরক্ষণ: প্রাসঙ্গিক লেনদেনের রেকর্ড, পেমেন্ট তথ্য, স্ক্রিনশট, বিজ্ঞাপন, ইউআরএল, যোগাযোগের তথ্য এবং অন্যান্য প্রাপ্ত প্রমাণ সংরক্ষণ করা।",
      "যথাযথ কর্তৃপক্ষের কাছে রিপোর্ট: সাইবার ক্রাইম ইনভেস্টিগেশন ইউনিট, আইনশৃঙ্খলা রক্ষাকারী বাহিনী, আর্থিক প্রতিষ্ঠান এবং অন্যান্য যথাযথ কর্তৃপক্ষের কাছে অভিযোগ বা রিপোর্ট দাখিল করা এবং আইনসম্মত অনুরোধে প্রয়োজনীয় নথিপত্র সরবরাহ করা।",
      "বাংলাদেশের আইনে প্রতিকার: গণপ্রজাতন্ত্রী বাংলাদেশের প্রচলিত আইনের অধীনে যথাযথ আইনি প্রতিকার গ্রহণ করা।",
      "ডিজিটাল অ্যাসেট তদন্ত ও অ-হস্তক্ষেপ: প্রয়োজনে সংশ্লিষ্ট ফেসবুক পেজ, ওয়েবসাইট, ব্যবসায়িক পরিচয়, পেমেন্ট অ্যাকাউন্ট, টেলিফোন নম্বর এবং সংশ্লিষ্ট ডিজিটাল কার্যক্রমের তদন্তের অনুরোধ জানানো হতে পারে। এজেন্সি বৈধ তদন্ত প্রক্রিয়ায় পূর্ণ সহযোগিতা করবে এবং কোনো সরকারি তদন্তে হস্তক্ষেপ করবে না।",
      "ক্লায়েন্টের স্বীকৃতি: ক্লায়েন্ট স্বীকার করেন যে সন্দেহজনক প্রতারণামূলক বা অবৈধ কার্যক্রমের ফলে সেবা স্থগিত, পেমেন্ট যাচাই, যথাযথ কর্তৃপক্ষের কাছে রিপোর্ট এবং প্রযোজ্য আইনি পদক্ষেপ গ্রহণ করা হতে পারে।"
    ]
  },
  {
    id: "official-communication-and-anti-harassment-policy",
    title_en: "14. Official Communication, Anti-Harassment & Employee Protection Policy",
    title_bn: "১৪. অফিশিয়াল যোগাযোগ, হয়রানি-বিরোধী ও কর্মী সুরক্ষা নীতিমালা",
    category: "compliance",
    badge: { en: "Official Channels Only", bn: "অফিশিয়াল চ্যানেল" },
    summary_en: "IMPORTANT – OFFICIAL COMMUNICATION WARNING: Clients, advertisers, and associated individuals are strictly requested to refrain from repeated unwanted phone calls, unsolicited messages, threats, harassment, abusive language, intimidation, or any conduct that disrupts the Agency's normal business operations.",
    summary_bn: "গুরুত্বপূর্ণ – অফিশিয়াল যোগাযোগ সতর্কতা: ক্লায়েন্ট, বিজ্ঞাপনদাতা ও সংশ্লিষ্ট সকলকে বারবার অপ্রয়োজনীয় ফোন কল, অনাকাঙ্ক্ষিত মেসেজ, হুমকি, হয়রানি, অশালীন ভাষা, ভয়ভীতি প্রদর্শন বা এজেন্সির স্বাভাবিক ব্যবসায়িক কার্যক্রমে বিঘ্ন সৃষ্টিকারী যেকোনো আচরণ থেকে বিরত থাকার জন্য কঠোরভাবে অনুরোধ করা হচ্ছে।",
    points_en: [
      "Anti-Harassment & Record Preservation: If any individual repeatedly contacts, threatens, harasses, or attempts to intimidate our employees or representatives, Boosting Agency BD reserves the right to preserve relevant phone numbers, call logs, call recordings where lawfully obtained, messages, screenshots, and other communication records, and submit relevant evidence to law enforcement agencies and competent authorities when necessary.",
      "Channel & Service Protection: Restrict, block, or discontinue communication through the phone numbers or communication channels being misused; suspend non-essential communication or services where reasonably necessary to protect employees and business operations; and seek appropriate legal remedies under the applicable laws of Bangladesh.",
      "Designated Official Communication Channels: Clients must use designated channels for inquiries, complaints, billing disputes, and refund requests — Official Website: https://boostingagencyofficial.site/ | Service Website: https://service.boostingagencyofficial.site/ | Additional Service Website: https://service1.boostingagencyofficial.site/ | Unit Website (Mahaa Digital IT): https://mahaadigitalit.site/ | Official WhatsApp & Hotline: +880 1518 961899.",
      "Our Position: Boosting Agency BD is committed to resolving disputes professionally and lawfully. However, threats, harassment, intimidation, abusive communication, or deliberate interference with our employees and business operations will not be tolerated. We reserve the right to take reasonable protective measures and pursue appropriate legal remedies whenever necessary."
    ],
    points_bn: [
      "হয়রানি-বিরোধী ও রেকর্ড সংরক্ষণ: কোনো ব্যক্তি বারবার অযাচিত যোগাযোগ, হুমকি, হয়রানি বা আমাদের কর্মী ও প্রতিনিধিদের ভয়ভীতি দেখানোর চেষ্টা করলে বুস্টিং এজেন্সি বিডি সংশ্লিষ্ট ফোন নম্বর, কল লগ, আইনসম্মতভাবে সংরক্ষিত কল রেকর্ডিং, মেসেজ, স্ক্রিনশট ও অন্যান্য প্রমাণ সংরক্ষণ এবং প্রয়োজনে আইনশৃঙ্খলা রক্ষাকারী বাহিনীর কাছে জমা দেওয়ার অধিকার রাখে।",
      "চ্যানেল ও কর্মী সুরক্ষা ব্যবস্থা: অপব্যবহৃত ফোন নম্বর বা যোগাযোগ মাধ্যম সীমাবদ্ধ, ব্লক বা বিচ্ছিন্ন করা; কর্মী ও ব্যবসায়িক কার্যক্রম রক্ষায় অপ্রয়োজনীয় যোগাযোগ বা সেবা সাময়িক স্থগিত করা এবং বাংলাদেশের প্রচলিত আইনে যথাযথ আইনি ব্যবস্থা গ্রহণ করা।",
      "নির্ধারিত অফিশিয়াল যোগাযোগ মাধ্যম: সেবা সংক্রান্ত জিজ্ঞাসা, অভিযোগ, বিলিং বিরোধ বা রিফান্ড অনুরোধের জন্য নির্ধারিত মাধ্যম ব্যবহার করুন — অফিশিয়াল ওয়েবসাইট: https://boostingagencyofficial.site/ | সার্ভিস ওয়েবসাইট: https://service.boostingagencyofficial.site/ | অতিরিক্ত সার্ভিস ওয়েবসাইট: https://service1.boostingagencyofficial.site/ | সিস্টার ইউনিট (Mahaa Digital IT): https://mahaadigitalit.site/ | অফিশিয়াল হোয়াটসঅ্যাপ ও হটলাইন: +880 1518 961899।",
      "আমাদের অবস্থান: বুস্টিং এজেন্সি বিডি পেশাদার ও আইনানুগ উপায়ে বিরোধ নিষ্পত্তিতে প্রতিশ্রুতিবদ্ধ। তবে কর্মীদের প্রতি হুমকি, হয়রানি, ভয়ভীতি, অশালীন আচরণ বা ব্যবসায়িক কার্যক্রমে ইচ্ছাকৃত হস্তক্ষেপ কোনোভাবেই বরদাশত করা হবে না।"
    ]
  },
  {
    id: "policy-enforcement-suspension-and-termination",
    title_en: "15. Policy Enforcement, Suspension & Termination",
    title_bn: "১৫. নীতিমালা প্রয়োগ, সেবা স্থগিতকরণ ও চুক্তি বাতিল",
    category: "compliance",
    badge: { en: "Enforcement & Rights", bn: "নীতি প্রয়োগ ও অধিকার" },
    summary_en: "Agency's Right to Enforce Policies: Any violation of these Terms & Conditions, fraudulent activity, provision of false information, misuse of agency services, or involvement in prohibited advertising may result in rejection, suspension, verification, reporting, or termination.",
    summary_bn: "এজেন্সির নীতিমালা প্রয়োগের অধিকার: এই শর্তাবলীর কোনো লঙ্ঘন, প্রতারণামূলক কার্যক্রম, মিথ্যা তথ্য প্রদান, সেবার অপব্যবহার বা নিষিদ্ধ বিজ্ঞাপনে সম্পৃক্ততার ক্ষেত্রে এজেন্সি তাৎক্ষণিক ব্যবস্থা গ্রহণ ও চুক্তি বাতিল করতে পারবে।",
    points_en: [
      "Immediate Enforcement Measures: Immediate rejection of the advertising request, campaign suspension or termination, temporary restriction of agency services pending verification, and additional identity or transaction verification.",
      "Reporting & Termination: Reporting to relevant advertising platforms or competent authorities where appropriate, and contract termination in accordance with applicable law and these Terms.",
      "Settlement of Balances & Refunds: Any outstanding financial settlement, unspent advertising balance, disputed amount, or refund will be handled according to the applicable Refund Policy, this Agreement, and the laws of Bangladesh.",
      "Client Rights Safeguard: Nothing in this section authorizes the Agency to confiscate client funds, impose unlawful penalties, or disregard any legal rights of the client."
    ],
    points_bn: [
      "তাৎক্ষণিক ব্যবস্থা: বিজ্ঞাপন অনুরোধ তাৎক্ষণিক প্রত্যাখ্যান, ক্যাম্পেইন স্থগিত বা বন্ধ করা, যাচাইকরণ সম্পন্ন না হওয়া পর্যন্ত সেবা সীমাবদ্ধ করা এবং অতিরিক্ত পরিচয় বা লেনদেন যাচাইকরণ।",
      "রিপোর্টিং ও চুক্তি সমাপ্তি: প্রযোজ্য ক্ষেত্রে সংশ্লিষ্ট বিজ্ঞাপন প্ল্যাটফর্ম বা যথাযথ কর্তৃপক্ষের কাছে রিপোর্ট করা এবং প্রচলিত আইন ও এই শর্তাবলী অনুযায়ী চুক্তি বাতিল করা।",
      "আর্থিক নিষ্পত্তি ও রিফান্ড: যেকোনো বকেয়া হিসাব, অব্যবহৃত বিজ্ঞাপন ব্যালেন্স, বিতর্কিত অর্থ বা রিফান্ড প্রযোজ্য রিফান্ড নীতিমালা, এই চুক্তি এবং বাংলাদেশের আইন অনুযায়ী নিষ্পত্তি করা হবে।",
      "ক্লায়েন্টের আইনি অধিকার সুরক্ষা: এই ধারার কোনো কিছুই এজেন্সিকে ক্লায়েন্টের অর্থ বেআইনিভাবে বাজেয়াপ্ত করা, অবৈধ জরিমানা আরোপ করা বা ক্লায়েন্টের কোনো বৈধ আইনি অধিকার উপেক্ষা করার ক্ষমতা দেয় না।"
    ]
  },
  {
    id: "client-declaration-and-acceptance",
    title_en: "16. Client Declaration & Acceptance",
    title_bn: "১৬. ক্লায়েন্টের ঘোষণা ও সম্মতি",
    category: "terms",
    badge: { en: "Client Declaration", bn: "ক্লায়েন্ট ঘোষণা" },
    summary_en: "By purchasing, requesting, or continuing to use Boosting Agency BD's services, the client confirms that all submitted information is genuine, the client holds legal authority to advertise, and all terms and communication standards are accepted.",
    summary_bn: "বুস্টিং এজেন্সি বিডি-র কোনো সেবা ক্রয়, অনুরোধ বা ব্যবহার অব্যাহত রাখার মাধ্যমে ক্লায়েন্ট নিশ্চিত করছেন যে প্রদত্ত সকল তথ্য সঠিক, বিজ্ঞাপনের বৈধ অধিকার ক্লায়েন্টের রয়েছে এবং এই সকল নীতিমালা তিনি মেনে চলছেন।",
    points_en: [
      "Accuracy of Information: All submitted business, identity, product, and payment information is accurate and genuine.",
      "Legal Authority & Lawful Use: The client has the legal authority to advertise the relevant products or services and will not use the Agency's services for fraud, deception, illegal activities, or prohibited advertising.",
      "Legal & Platform Compliance: The client agrees to comply with applicable Bangladesh laws and relevant advertising platform policies.",
      "Understanding of Procedures & Professional Conduct: The client understands the Agency's verification, campaign suspension, temporary fund-hold, evidence-preservation, and lawful reporting procedures, and agrees to communicate professionally through designated official channels.",
      "Integral Terms Agreement: These provisions form an integral part of the Boosting Agency BD Terms & Conditions and should be read together with all existing payment, refund, privacy, liability, and dispute-resolution provisions."
    ],
    points_bn: [
      "তথ্যের সত্যতা: প্রদত্ত সকল ব্যবসায়িক, পরিচয়, পণ্য এবং পেমেন্ট সংক্রান্ত তথ্য সঠিক ও প্রকৃত।",
      "আইনি অধিকার ও বৈধ ব্যবহার: সংশ্লিষ্ট পণ্য বা সেবা বিজ্ঞাপনের পূর্ণ আইনি অধিকার ক্লায়েন্টের রয়েছে এবং প্রতারণা, বিভ্রান্তি, অবৈধ কাজ বা নিষিদ্ধ বিজ্ঞাপনের জন্য এজেন্সির সেবা ব্যবহার করবেন না।",
      "আইন ও প্ল্যাটফর্ম নীতিমালা অনুসরণ: ক্লায়েন্ট বাংলাদেশের প্রচলিত আইন এবং প্রাসঙ্গিক বিজ্ঞাপন প্ল্যাটফর্মের নীতিমালা মেনে চলতে সম্মত হচ্ছেন।",
      "প্রক্রিয়া ও পেশাদার যোগাযোগ: ক্লায়েন্ট এজেন্সির যাচাইকরণ, ক্যাম্পেইন স্থগিতকরণ, সাময়িক ফান্ড-হোল্ড, প্রমাণ সংরক্ষণ ও আইনানুগ রিপোর্টিং প্রক্রিয়া সম্পর্কে অবগত এবং নির্ধারিত অফিশিয়াল চ্যানেলের মাধ্যমে পেশাদারভাবে যোগাযোগ করতে সম্মত।",
      "সমন্বিত চুক্তির অংশ: এই ধারাগুলো বুস্টিং এজেন্সি বিডি-র শর্তাবলীর অবিচ্ছেদ্য অংশ হিসেবে বিদ্যমান পেমেন্ট, রিফান্ড, গোপনীয়তা, দায়বদ্ধতা ও বিরোধ নিষ্পত্তি বিধানের সাথে একত্রে প্রযোজ্য হবে।"
    ]
  }
]
