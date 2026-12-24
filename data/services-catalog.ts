export interface ServiceMethodology {
  whatIsIt: string
  whatIsItBn: string
  whyNeeded: string
  whyNeededBn: string
  howWeExecute: string
  howWeExecuteBn: string
  tools: string
  toolsBn: string
  optimizationProcess: string
  optimizationProcessBn: string
  kpis: string
  kpisBn: string
  expectedImpact: string
  expectedImpactBn: string
}

export interface ServiceCatalogItem {
  id: string
  category: string
  categoryBn: string
  title: string
  titleBn: string
  description: string
  descriptionBn: string
  benefits: string
  benefitsBn: string
  image: string
  iconKey:
    | "social-ads"
    | "google-ads"
    | "seo"
    | "web-design"
    | "strategy"
    | "branding"
    | "content"
    | "ai-automation"
    | "web-app"
    | "automation"
    | "ai-agent"
    | "lead-gen"
    | "ecom-ads"
    | "analytics"
    | "creative-production"
    | "cod-courier"
    | "profit-bi"
  features: string[]
  featuresBn: string[]
  methodology: ServiceMethodology
  hasCalculator?: boolean
}

export const SERVICES_CATALOG: ServiceCatalogItem[] = [
  {
    id: "social-ads",
    category: "Advanced Performance Marketing",
    categoryBn: "অ্যাডভান্সড পারফরম্যান্স মার্কেটিং",
    title: "Facebook & Instagram Ads (Meta Andromeda)",
    titleBn: "ফেসবুক ও ইনস্টাগ্রাম বিজ্ঞাপন (মেটা অ্যান্ড্রোমিডা)",
    description:
      "Full-funnel Meta Andromeda & AI-driven advertising uniting broad targeting, high-velocity creative variation, retargeting funnels, and CAPI conversion feedback.",
    descriptionBn:
      "মেটা অ্যান্ড্রোমিডা ও AI-চালিত ফুল-ফানেল বিজ্ঞাপন—ব্রড টার্গেটিং, ক্রিয়েটিভ ভ্যারিয়েশন, রিটার্গেটিং এবং CAPI সিগন্যাল সমন্বয়ে পরিচালিত।",
    benefits:
      "Built for Meta's modern Andromeda retrieval engine so creative diversity finds profitable buyers across Bangladesh and global markets instead of wasting budget on overly narrow ad sets.",
    benefitsBn:
      "মেটার আধুনিক অ্যান্ড্রোমিডা অ্যালগরিদম অনুযায়ী সাজানো, যাতে ক্রিয়েটিভ বৈচিত্র্যের মাধ্যমে সঠিক ক্রেতাদের কাছে কম খরচে পৌঁছানো যায়।",
    image: "/images/services/social-ads.webp",
    iconKey: "social-ads",
    features: [
      "Meta Andromeda & AI-driven Advantage+ structure",
      "Full-funnel campaign & retargeting architecture",
      "Broad targeting powered by creative variation",
      "Customer acquisition & purchase optimization",
      "Dynamic product catalog (DPA) & Reels ads",
      "Meta Pixel & server-side CAPI signal sync",
    ],
    featuresBn: [
      "মেটা অ্যান্ড্রোমিডা ও AI-চালিত Advantage+ স্ট্রাকচার",
      "ফুল-ফানেল ক্যাম্পেইন ও রিটার্গেটিং ফানেল",
      "ক্রিয়েটিভ ভ্যারিয়েশন নির্ভর ব্রড টার্গেটিং",
      "কাস্টমার অ্যাকুইজিশন ও পারচেজ অপটিমাইজেশন",
      "ডাইনামিক প্রোডাক্ট ক্যাটালগ (DPA) ও রিলস অ্যাড",
      "মেটা পিক্সেল ও সার্ভার-সাইড CAPI সিগন্যাল সিঙ্ক",
    ],
    methodology: {
      whatIsIt:
        "End-to-end Facebook & Instagram performance media buying engineered for Meta's Andromeda AI retrieval and auction system.",
      whatIsItBn:
        "মেটার আধুনিক অ্যান্ড্রোমিডা AI অকশন সিস্টেমের উপযোগী সম্পূর্ণ ফেসবুক ও ইনস্টাগ্রাম পারফরম্যান্স বিজ্ঞাপন পরিচালনা।",
      whyNeeded:
        "Outdated micro-targeting raises CPMs and stalls scaling. Modern e-commerce stores need broad algorithmic liquidity paired with diverse creative signals and verified CAPI data.",
      whyNeededBn:
        "পুরনো পদ্ধতির অতি-সীমিত টার্গেটিং বিজ্ঞাপনের খরচ বাড়িয়ে দেয়; স্কেলিংয়ের জন্য প্রয়োজন ব্রড টার্গেটিং ও মানসম্মত ক্রিয়েটিভ সিগন্যাল।",
      howWeExecute:
        "We organize campaigns into prospecting, retargeting, and retention tiers—feeding weekly static, UGC, and product creative batches alongside catalog and inbox-to-web funnels.",
      howWeExecuteBn:
        "প্রসপেক্টিং, রিটার্গেটিং ও রিটেনশন ফানেলে ক্যাম্পেইন সাজিয়ে প্রতি সপ্তাহে নতুন স্ট্যাটিক, UGC ও প্রোডাক্ট ক্রিয়েটিভ টেস্ট করা হয়।",
      tools: "Meta Ads Manager, Meta Business Suite, Meta Pixel & Conversions API (CAPI), Advantage+ Shopping",
      toolsBn: "Meta Ads Manager, Business Suite, Meta Pixel ও Conversions API (CAPI), Advantage+ Shopping",
      optimizationProcess:
        "Daily spend pacing, frequency monitoring, creative fatigue rotation, and CPA/ROAS budget reallocation toward winning ad concepts.",
      optimizationProcessBn:
        "দৈনিক বাজেট পেসিং, ফ্রিকোয়েন্সি যাচাই, দুর্বল ক্রিয়েটিভ পরিবর্তন এবং লাভজনক অ্যাড সেটে বাজেট স্থানান্তর।",
      kpis: "CPA (Cost per Acquisition), ROAS, Hook Rate, Hold Rate, CTR, CPM, Purchase & Qualified Message Cost",
      kpisBn: "CPA, ROAS, হুক রেট, হোল্ড রেট, CTR, CPM এবং পারচেজ ও কোয়ালিফাইড মেসেজ কস্ট",
      expectedImpact:
        "More stable acquisition costs during scale, stronger signal quality for Meta's delivery algorithm, and cleaner purchase or inbox order volume.",
      expectedImpactBn:
        "বাজেট বাড়ানোর সময় স্থিতিশীল CPA বজায় থাকা এবং মেটা অ্যালগরিদমে শক্তিশালী কনভার্সন সিগন্যাল তৈরি হওয়া।",
    },
  },
  {
    id: "google-ads",
    category: "Multi-Channel Paid Search & Video",
    categoryBn: "মাল্টি-চ্যানেল সার্চ ও শর্ট-ভিডিও অ্যাডস",
    title: "Google & TikTok Ads Management",
    titleBn: "গুগল ও টিকটক বিজ্ঞাপন ম্যানেজমেন্ট",
    description:
      "Capture active buyer intent on Google Search, Shopping, Display & YouTube alongside high-velocity short-video discovery campaigns on TikTok.",
    descriptionBn:
      "গুগল সার্চ, শপিং, ডিসপ্লে ও ইউটিউবের পাশাপাশি টিকটক শর্ট-ভিডিও বিজ্ঞাপনের মাধ্যমে হাই-ইন্টেন্ট ক্রেতাদের কাছে পৌঁছান।",
    benefits:
      "Diversifies your e-commerce traffic beyond Meta so your store captures search-driven demand and fast-moving social video buyers simultaneously.",
    benefitsBn:
      "শুধু মেটার ওপর নির্ভরশীলতা কমিয়ে গুগল সার্চের সক্রিয় ক্রেতা এবং টিকটকের ভিডিও অডিয়েন্স থেকেও নিয়মিত অর্ডার নিশ্চিত করে।",
    image: "/images/services/google-ads.webp",
    iconKey: "google-ads",
    features: [
      "Google Search & Performance Max (PMax)",
      "Google Shopping feed & merchant compliance",
      "TikTok Ads Manager & TikTok Pixel setup",
      "YouTube In-Stream & Demand Gen funnels",
      "Negative keyword & placement exclusion hygiene",
      "Enhanced conversion & UTM revenue tracking",
    ],
    featuresBn: [
      "গুগল সার্চ ও পারফরম্যান্স ম্যাক্স (PMax)",
      "গুগল শপিং ফিড ও মার্চেন্ট সেটআপ",
      "টিকটক অ্যাডস ম্যানেজার ও টিকটক পিক্সেল",
      "ইউটিউব ইন-স্ট্রিম ও ডিমান্ড জেন ফানেল",
      "নেগেটিভ কিওয়ার্ড ও অপ্রয়োজনীয় প্লেসমেন্ট ব্লক",
      "এনহ্যান্সড কনভার্সন ও UTM রেভিনিউ ট্র্যাকিং",
    ],
    methodology: {
      whatIsIt:
        "Intent-based Google Ads (Search, Shopping, PMax, YouTube) combined with performance TikTok Ads Management for multi-channel e-commerce acquisition.",
      whatIsItBn:
        "গুগল সার্চ, শপিং, PMax ও ইউটিউবের সাথে টিকটক পারফরম্যান্স বিজ্ঞাপনের সমন্বিত মাল্টি-চ্যানেল অ্যাকুইজিশন।",
      whyNeeded:
        "Relying on a single ad platform creates risk during CPM spikes or policy shifts. Google captures bottom-of-funnel searchers while TikTok opens new scalable audiences.",
      whyNeededBn:
        "একটি মাত্র প্ল্যাটফর্মের ওপর নির্ভর করলে CPM বাড়লে বিক্রি কমে যায়; গুগল ও টিকটক বিক্রির নতুন চ্যানেল খুলে দেয়।",
      howWeExecute:
        "We segment exact/phrase commercial keywords with strict negative exclusions, optimize Merchant Center feeds, and launch native vertical TikTok video funnels.",
      howWeExecuteBn:
        "কমার্শিয়াল কিওয়ার্ড ও নেগেটিভ লিস্ট তৈরি, গুগল মার্চেন্ট ফিড অপটিমাইজেশন এবং টিকটকে নেটিভ শর্ট-ভিডিও অ্যাডস চালু করা হয়।",
      tools: "Google Ads, Google Merchant Center, TikTok Ads Manager, TikTok Pixel, Google Tag Manager, GA4",
      toolsBn: "Google Ads, Merchant Center, TikTok Ads Manager, TikTok Pixel, GTM ও GA4",
      optimizationProcess:
        "Weekly search-term pruning, bid-strategy calibration, product SKU margin segmentation, and TikTok creative refresh cycles.",
      optimizationProcessBn:
        "সাপ্তাহিক সার্চ-টার্ম অডিট, বিড ক্যালিব্রেশন, লাভজনক SKU আলাদা করা এবং টিকটক ক্রিয়েটিভ আপডেট।",
      kpis: "Search Impression Share, Cost per Conversion, PMax & Shopping ROAS, TikTok CPA, View-Through Conversions",
      kpisBn: "সার্চ ইম্প্রেশন শেয়ার, কস্ট-পার-কনভার্সন, PMax ROAS ও টিকটক CPA",
      expectedImpact:
        "Reduced wasted clicks via negative keyword discipline and incremental revenue from non-Meta discovery and active search intent.",
      expectedImpactBn:
        "অকার্যকর ক্লিকে অপচয় কমানো এবং মেটার বাইরেও সার্চ ও ভিডিও চ্যানেল থেকে নিয়মিত অর্ডার বৃদ্ধি।",
    },
  },
  {
    id: "creative-production",
    category: "Creative Production & Optimization",
    categoryBn: "ক্রিয়েটিভ প্রোডাকশন ও অপটিমাইজেশন",
    title: "Creative Strategy, UGC & Ad Production",
    titleBn: "ক্রিয়েটিভ প্রোডাকশন ও অ্যাড অপটিমাইজেশন",
    description:
      "End-to-end static ads, video ads, UGC-style creative strategy, product-focused visuals, hook & angle development, ad copywriting, and structured creative testing.",
    descriptionBn:
      "স্ট্যাটিক অ্যাড, ভিডিও ক্রিয়েটিভ, UGC-স্টাইল অ্যাড স্ট্র্যাটেজি, হুক ও অ্যাঙ্গেল ডেভেলপমেন্ট, কপিরাইটিং এবং ক্রিয়েটিভ পারফরম্যান্স বিশ্লেষণ।",
    benefits:
      "Creative is the primary targeting lever on Meta and TikTok. Our structured testing system systematically turns buyer objections into high-converting visual hooks.",
    benefitsBn:
      "মেটা ও টিকটকে সফলতার মূল চাবিকাঠি হলো ক্রিয়েটিভ। আমাদের টেস্টিং ফ্রেমওয়ার্ক ক্রেতাদের প্রশ্নের উত্তর দিয়ে কনভার্সন বাড়ায়।",
    image: "/images/services/content.webp",
    iconKey: "creative-production",
    features: [
      "Static Ad Creative & carousel systems",
      "Video Ad Creative & short Reels edits",
      "UGC-style Ad Strategy & creator briefs",
      "Product-focused Creative & demo visuals",
      "Hook & Angle Development frameworks",
      "Ad Copywriting & Creative Performance Analysis",
    ],
    featuresBn: [
      "হাই-কনভার্টিং স্ট্যাটিক অ্যাড ও ক্যারোসেল",
      "ভিডিও অ্যাড ও শর্ট রিলস এডিটিং",
      "UGC-স্টাইল অ্যাড স্ট্র্যাটেজি ও স্ক্রিপ্ট",
      "প্রোডাক্ট-কেন্দ্রিক ভিজ্যুয়াল ও ডেমো",
      "হুক ও অ্যাঙ্গেল ডেভেলপমেন্ট ফ্রেমওয়ার্ক",
      "অ্যাড কপিরাইটিং ও ক্রিয়েটিভ অ্যানালিটিক্স",
    ],
    methodology: {
      whatIsIt:
        "A complete performance creative engine producing static, motion, and UGC-style ad assets backed by hook, angle, and post-launch metric analysis.",
      whatIsItBn:
        "হুক, অ্যাঙ্গেল ও ডেটা বিশ্লেষণের ভিত্তিতে স্ট্যাটিক, ভিডিও এবং UGC-স্টাইল বিজ্ঞাপন তৈরির পূর্ণাঙ্গ সিস্টেম।",
      whyNeeded:
        "Running one creative until fatigue drives up CPA. E-commerce brands require continuous fresh angles (problem/solution, social proof, comparison, offer) to sustain scale.",
      whyNeededBn:
        "একই বিজ্ঞাপন দীর্ঘদিন চালালে অ্যাড ফ্যাটিগ তৈরি হয় এবং খরচ বেড়ে যায়; স্কেল করার জন্য নিয়মিত নতুন অ্যাঙ্গেল প্রয়োজন।",
      howWeExecute:
        "We research buyer reviews and objections, script 3-second visual/text hooks, design static & video variations, and deploy structured creative testing sprints.",
      howWeExecuteBn:
        "ক্রেতাদের রিভিউ ও প্রশ্ন বিশ্লেষণ করে ৩-সেকেন্ডের হুক, স্ক্রিপ্ট, স্ট্যাটিক ও ভিডিও ভ্যারিয়েশন তৈরি করে নিয়মিত টেস্টিং করা হয়।",
      tools: "Creative Testing Matrix, Figma, Adobe Creative Cloud, CapCut/Premiere Workflows, Meta & TikTok Breakdown Metrics",
      toolsBn: "ক্রিয়েটিভ টেস্টিং ম্যাট্রিক্স, Figma, Adobe Creative Cloud, ভিডিও এডিটিং এবং মেটা/টিকটক মেট্রিক্স",
      optimizationProcess:
        "We evaluate 3-second thumbstop rate, hold rate, outbound CTR, and CPA by creative angle—iterating winning hooks into new format variations.",
      optimizationProcessBn:
        "৩-সেকেন্ড থাম্বস্টপ রেট, হোল্ড রেট, আউটবাউন্ড CTR এবং প্রতিটি অ্যাঙ্গেলের CPA মেপে সেরা হুকগুলোর নতুন ভ্যারিয়েশন তৈরি করা হয়।",
      kpis: "Thumbstop Rate (3s Video Plays), Hold Rate (15s/ThruPlay), Outbound CTR, Creative CPA, Spend Share per Concept",
      kpisBn: "থাম্বস্টপ রেট, হোল্ড রেট, আউটবাউন্ড CTR, ক্রিয়েটিভ-ভিত্তিক CPA এবং অ্যাড ফ্যাটিগ সাইকেল",
      expectedImpact:
        "Stronger scroll-stopping power, lower CPM/CPC on broad audiences, and repeatable creative winners ready for higher daily budgets.",
      expectedImpactBn:
        "ব্রড অডিয়েন্সে তুলনামূলক কম ক্লিক-খরচ এবং বাজেট বাড়ানোর উপযোগী উইনিং ক্রিয়েটিভ তৈরি।",
    },
  },
  {
    id: "cod-courier-optimization",
    category: "COD, Courier & CRO Systems",
    categoryBn: "COD, কুরিয়ার ও CRO অপটিমাইজেশন",
    title: "COD, Courier & CRO Optimization",
    titleBn: "COD যাচাই, কুরিয়ার ও CRO অপটিমাইজেশন",
    description:
      "Turn ad clicks into delivered cash: Landing page CRO, COD order confirmation, fake order detection, courier analytics, and return (RTO) reduction.",
    descriptionBn:
      "ক্লিককে প্রকৃত ক্যাশ ডেলিভারিতে রূপান্তর করুন—ল্যান্ডিং পেজ CRO, COD অর্ডার যাচাই, ফেইক অর্ডার প্রতিরোধ, কুরিয়ার অ্যানালিটিক্স ও রিটার্ন কমানো।",
    benefits:
      "In Bangladesh's COD-heavy e-commerce market, winning ads fail if fake orders and courier RTO returns eat margin. We optimize checkout conversion and actual delivery success.",
    benefitsBn:
      "বাংলাদেশের COD ই-কমার্সে ফেইক অর্ডার ও কুরিয়ার রিটার্ন (RTO) লাভের বড় অংশ খেয়ে ফেলে; আমরা চেকআউট CRO ও ডেলিভারি রেট উভয়ই উন্নত করি।",
    image: "/images/services/ecom-ads.webp",
    iconKey: "cod-courier",
    features: [
      "Conversion Rate Optimization (CRO) & checkout UX",
      "COD Order Verification & confirmation flows",
      "Fake Order Detection & duplicate/IP blocking",
      "Courier Performance Comparison by zone",
      "Delivery Success Rate & RTO return analysis",
      "Order cancellation & delivery cost optimization",
    ],
    featuresBn: [
      "কনভার্সন রেট অপটিমাইজেশন (CRO) ও চেকআউট UX",
      "COD অর্ডার ভেরিফিকেশন ও কনফার্মেশন সিস্টেম",
      "ফেইক অর্ডার ডিটেকশন ও ডুপ্লিকেট ফিল্টারিং",
      "জোন-ভিত্তিক কুরিয়ার পারফরম্যান্স তুলনা",
      "ডেলিভারি সাকসেস রেট ও রিটার্ন (RTO) বিশ্লেষণ",
      "অর্ডার ক্যান্সেলেশন ও ডেলিভারি খরচ কমানো",
    ],
    methodology: {
      whatIsIt:
        "Post-click e-commerce conversion engineering paired with Bangladesh-specific Cash-on-Delivery verification, fraud prevention, and courier delivery analytics.",
      whatIsItBn:
        "ওয়েবসাইটের চেকআউট কনভার্সন অপটিমাইজেশন এবং বাংলাদেশের ই-কমার্সের জন্য COD অর্ডার যাচাই ও কুরিয়ার পারফরম্যান্স অ্যানালিটিক্স।",
      whyNeeded:
        "Low landing page CVR wastes ad clicks, while unverified COD orders trigger 15–30%+ RTO losses from dual shipping fees and damaged stock.",
      whyNeededBn:
        "দুর্বল ল্যান্ডিং পেজ অ্যাড খরচ বাড়ায় এবং যাচাইবিহীন COD অর্ডারের কারণে কুরিয়ার রিটার্ন চার্জ ও স্টক ক্ষতি তৈরি হয়।",
      howWeExecute:
        "We streamline one-page COD checkouts, implement OTP/WhatsApp/call confirmation triggers, flag high-risk repeat returners, and benchmark courier partners per district.",
      howWeExecuteBn:
        "সহজ ওয়ান-পেজ COD চেকআউট, হোয়াটসঅ্যাপ/SMS/কল কনফার্মেশন, ঝুঁকিপূর্ণ অর্ডার স্কোরিং এবং জেলা-ভিত্তিক কুরিয়ার ডেলিভারি ট্র্যাকিং সেটআপ করা হয়।",
      tools: "Steadfast / Pathao / RedX Delivery Logs, WooCommerce/Shopify Fraud & OTP Rules, WhatsApp Business API, Heatmap & Checkout Analytics",
      toolsBn: "Steadfast/Pathao/RedX ডেটা অ্যানালিটিক্স, ওয়েবসাইট ফ্রড ও OTP রুলস, WhatsApp API ও হিটম্যাপ অ্যানালিটিক্স",
      optimizationProcess:
        "Weekly checkout drop-off diagnostics, courier success-rate comparisons by upazila/hub, and cancellation-reason feedback loops.",
      optimizationProcessBn:
        "সাপ্তাহিক চেকআউট ড্রপ-অফ বিশ্লেষণ, কুরিয়ার হাব অনুযায়ী ডেলিভারি রেট পর্যালোচনা এবং ক্যান্সেলেশন কারণ সমাধান।",
      kpis: "Checkout Conversion Rate (CVR), Order Confirmation Rate, Delivery Success Rate (%), RTO / Return Rate (%), Net Logistics Cost per Delivered Order",
      kpisBn: "চেকআউট কনভার্সন রেট, অর্ডার কনফার্মেশন রেট, ডেলিভারি সাকসেস রেট (%) ও রিটার্ন (RTO) হার",
      expectedImpact:
        "Higher percentage of clicks completing checkout, fewer bogus dispatches leaving your warehouse, and improved net profit kept per 100 orders.",
      expectedImpactBn:
        "ভুয়া অর্ডার ডিসপ্যাচ হ্রাস, কুরিয়ার রিটার্ন খরচ সাশ্রয় এবং ডেলিভার্ড অর্ডার থেকে প্রকৃত মুনাফা বৃদ্ধি।",
    },
  },
  {
    id: "profit-bi",
    category: "Profit & Business Intelligence",
    categoryBn: "প্রফিট ও বিজনেস ইন্টেলিজেন্স",
    title: "E-Commerce Profit & Business Intelligence",
    titleBn: "ই-কমার্স প্রফিট ও বিজনেস ইন্টেলিজেন্স",
    description:
      "Measure true store profitability beyond platform ROAS: product-level margins, COGS, ad spend vs revenue, courier & return costs, LTV, and net profit dashboards.",
    descriptionBn:
      "শুধু অ্যাড ম্যানেজারের ROAS নয়—পণ্যের খরচ, অ্যাড স্পেন্ড, কুরিয়ার ও রিটার্ন খরচ, LTV এবং প্রকৃত নেট প্রফিট ড্যাশবোর্ড।",
    benefits:
      "High platform ROAS can still lose money if returns, discounts, or COGS are ignored. Profit BI gives founders daily clarity on real cash profit.",
    benefitsBn:
      "রিটার্ন খরচ ও পণ্যের আসল খরচ বাদ দিলে অনেক সময় বেশি ROAS-এও লস হতে পারে; প্রফিট BI আপনার প্রকৃত নিট মুনাফার পরিষ্কার ছবি দেয়।",
    image: "/images/services/analytics.webp",
    iconKey: "profit-bi",
    hasCalculator: true,
    features: [
      "Product-level Profit & Contribution Analysis",
      "Ad Spend & Realized Revenue Reporting",
      "Net Profit & Break-even ROAS Tracking",
      "Courier Cost & Return (RTO) Loss Analysis",
      "Customer Lifetime Value (LTV) & Repeat Cohorts",
      "Unified ROAS, CPA & Business Growth Dashboard",
    ],
    featuresBn: [
      "প্রোডাক্ট-ভিত্তিক প্রফিট ও মার্জিন অ্যানালাইসিস",
      "অ্যাড স্পেন্ড ও প্রকৃত ডেলিভারড রেভিনিউ রিপোর্ট",
      "নেট প্রফিট ও ব্রেক-ইভেন ROAS ট্র্যাকিং",
      "কুরিয়ার ফি ও রিটার্ন (RTO) ক্ষতির বিশ্লেষণ",
      "কাস্টমার লাইফটাইম ভ্যালু (LTV) ও রিপিট অর্ডার",
      "সমন্বিত ROAS, CPA ও বিজনেস গ্রোথ ড্যাশবোর্ড",
    ],
    methodology: {
      whatIsIt:
        "Financial and marketing intelligence combining ad-platform spend with product COGS, packaging, courier charges, return penalties, and repeat customer LTV.",
      whatIsItBn:
        "বিজ্ঞাপন খরচের সাথে পণ্যের মূল্য, প্যাকেজিং, কুরিয়ার ফি, রিটার্ন ক্ষতি এবং রিপিট কাস্টমার ভ্যালু যুক্ত করে প্রকৃত আর্থিক রিপোর্টিং।",
      whyNeeded:
        "Ad managers report gross order value before cancellations or returns. Scaling without break-even ROAS and delivered CPA metrics erodes working capital.",
      whyNeededBn:
        "অ্যাড ম্যানেজার ক্যান্সেলেশন বা রিটার্ন বাদ দিয়ে সেলস দেখায়; আসল ব্রেক-ইভেন হিসাব ছাড়া বাজেট বাড়ালে মূলধন ঝুঁকিতে পড়ে।",
      howWeExecute:
        "We map SKU unit costs, courier settlement sheets, Meta/Google/TikTok spend, and sGTM/GA4 attribution into unified executive sheets and dashboards.",
      howWeExecuteBn:
        "প্রতিটি পণ্যের খরচ, কুরিয়ার স্টেটমেন্ট এবং অ্যাড প্ল্যাটফর্মের ডেটা একত্রিত করে লাইভ প্রফিট ও ড্যাশবোর্ড তৈরি করা হয়।",
      tools: "Looker Studio, Google Sheets BI Pipelines, GA4, Server-Side GTM, Meta CAPI, Interactive Unit-Economics Calculator",
      toolsBn: "Looker Studio, Google Sheets BI, GA4, sGTM, Meta CAPI এবং ইন্টারঅ্যাক্টিভ প্রফিট ক্যালকুলেটর",
      optimizationProcess:
        "Monthly & weekly P&L reconciliations identifying profitable hero SKUs, loss-making products to pause, and repeat-purchase retention targets.",
      optimizationProcessBn:
        "সাপ্তাহিক ও মাসিক হিসাব মিলিয়ে সর্বোচ্চ লাভজনক পণ্যগুলোতে বাজেট ফোকাস এবং অলাভজনক অফার সমন্বয়।",
      kpis: "Net Profit (BDT), Net Margin (%), Real Delivered CPA, Blended MER, Break-even vs Actual ROAS, Repeat Customer Rate & LTV",
      kpisBn: "নিট মুনাফা (টাকা), নেট মার্জিন (%), প্রকৃত ডেলিভারড CPA, MER, ব্রেক-ইভেন ROAS এবং কাস্টমার LTV",
      expectedImpact:
        "Confident budget allocation backed by true contribution margin rather than vanity revenue numbers.",
      expectedImpactBn:
        "অনুমানের পরিবর্তে প্রকৃত নিট প্রফিট ডেটার ভিত্তিতে নিরাপদ ও লাভজনক স্কেলিং সিদ্ধান্ত।",
    },
  },
  {
    id: "web-design",
    category: "Web Engineering & CRO",
    categoryBn: "ওয়েব ডেভেলপমেন্ট ও CRO",
    title: "Web Design, E-Commerce & CRO",
    titleBn: "ওয়েব ডিজাইন, ই-কমার্স ও CRO",
    description:
      "Fast, mobile-first websites, product landing pages, and WooCommerce/Shopify/Next.js stores engineered for speed, buyer trust, and higher checkout conversion rates.",
    descriptionBn:
      "অ্যাডের ট্রাফিক থেকে সর্বোচ্চ বিক্রির জন্য দ্রুতগতির, মোবাইল-ফার্স্ট ওয়েবসাইট, প্রোডাক্ট ল্যান্ডিং পেজ এবং ই-কমার্স স্টোর ডেভেলপমেন্ট।",
    benefits:
      "Your landing page determines how much you pay per order. Better load speed, clear value hierarchy, and frictionless COD/bKash checkout turn more visitors into buyers.",
    benefitsBn:
      "ভালো ল্যান্ডিং পেজ প্রতি অর্ডারে আপনার বিজ্ঞাপনের খরচ কমিয়ে দেয়; দ্রুত লোডিং ও সহজ চেকআউট ভিজিটরদের ক্রেতায় রূপান্তর করে।",
    image: "/images/services/web-design.webp",
    iconKey: "web-design",
    features: [
      "Landing Page Optimization for paid traffic",
      "Conversion Rate Optimization (CRO) audits",
      "Shopify, WooCommerce & Next.js stores",
      "1-step COD & bKash/Nagad/SSLCommerz checkout",
      "Mobile speed & Core Web Vitals tuning",
      "Native Pixel, CAPI, GTM & GA4 dataLayer",
    ],
    featuresBn: [
      "পেইড ট্রাফিকের জন্য ল্যান্ডিং পেজ অপটিমাইজেশন",
      "কনভার্সন রেট অপটিমাইজেশন (CRO) অডিট",
      "Shopify, WooCommerce ও Next.js স্টোর",
      "১-স্টেপ COD ও বিকাশ/নগদ/SSLCommerz চেকআউট",
      "মোবাইল স্পিড ও কোর ওয়েব ভাইটালস টিউনিং",
      "বিল্ট-ইন পিক্সেল, CAPI, GTM ও GA4 ডেটা-লেয়ার",
    ],
    methodology: {
      whatIsIt:
        "Conversion-focused web engineering and landing page CRO built specifically for paid advertising and Bangladeshi/global e-commerce.",
      whatIsItBn:
        "পেইড বিজ্ঞাপন ও ই-কমার্স বিক্রির উদ্দেশ্যে নির্মিত দ্রুতগতির ওয়েবসাইট ও ল্যান্ডিং পেজ CRO।",
      whyNeeded:
        "Slow pages (>3s mobile load) and complex checkout forms cause 50%+ drop-off before purchase, wasting paid ad clicks.",
      whyNeededBn:
        "ধীরগতির সাইট ও জটিল চেকআউট ফর্মের কারণে অধিকাংশ ভিজিটর অর্ডার না করেই বেরিয়ে যায়।",
      howWeExecute:
        "We design above-the-fold clarity, sticky mobile order bars, trust signals, fast image/code delivery, and full e-commerce dataLayer instrumentation.",
      howWeExecuteBn:
        "পরিষ্কার অফার প্রেজেন্টেশন, স্টিকি মোবাইল অর্ডার বাটন, ট্রাস্ট ব্যাজ এবং সম্পূর্ণ ট্র্যাকিং ডেটা-লেয়ারসহ সাইট তৈরি করা হয়।",
      tools: "Next.js, React, WordPress/WooCommerce, Shopify, Tailwind CSS, Microsoft Clarity, PageSpeed Insights",
      toolsBn: "Next.js, React, WooCommerce, Shopify, Tailwind CSS, Clarity ও PageSpeed",
      optimizationProcess:
        "Scroll-depth and checkout abandonment monitoring paired with A/B headline, offer bundle, and checkout field streamlining.",
      optimizationProcessBn:
        "স্ক্রল-ডেপথ ও চেকআউট ড্রপ-অফ ডেটা দেখে হেডলাইন, বান্ডেল অফার ও ফর্ম ফিল্ড সহজ করা।",
      kpis: "Landing Page Conversion Rate (%), Add-to-Cart Rate, Checkout Completion Rate, Mobile LCP (<2.5s), Bounce Rate",
      kpisBn: "ল্যান্ডিং পেজ কনভার্সন রেট, কার্ট রেট, চেকআউট কমপ্লিশন এবং মোবাইল লোডিং স্পিড",
      expectedImpact:
        "Lower effective CPA from existing ad traffic through higher on-site conversion efficiency and fewer checkout drop-offs.",
      expectedImpactBn:
        "বর্তমান অ্যাড ট্রাফিক থেকেই বেশি অর্ডার পাওয়া এবং প্রতি অর্ডারের বিজ্ঞাপন খরচ কমে আসা।",
    },
  },
  {
    id: "ai-automation",
    category: "AI Marketing Automation",
    categoryBn: "এআই মার্কেটিং অটোমেশন",
    title: "AI Marketing & WhatsApp Automation",
    titleBn: "এআই মার্কেটিং ও হোয়াটসঅ্যাপ অটোমেশন",
    description:
      "Automate customer lifecycle communication with WhatsApp Business automation, AI support, lead qualification, abandoned cart recovery, segmentation, and auto-reporting.",
    descriptionBn:
      "হোয়াটসঅ্যাপ বিজনেস অটোমেশন, এআই কাস্টমার সাপোর্ট, অটোমেটেড লিড যাচাই, অ্যাবান্ডন্ড কার্ট রিকভারি, কাস্টমার সেগমেন্টেশন ও অটো রিপোর্টিং।",
    benefits:
      "Instant replies and automated follow-ups recover lost carts, verify buyer intent before manual calls, and drive repeat orders without expanding support headcount.",
    benefitsBn:
      "তাৎক্ষণিক উত্তর ও অটোমেটেড ফলো-আপ অসম্পূর্ণ অর্ডার পুনরুদ্ধার করে এবং বাড়তি জনবল ছাড়াই কাস্টমার সাপোর্ট ও রিপিট সেলস বাড়ায়।",
    image: "/images/services/ai-automation.webp",
    iconKey: "ai-automation",
    features: [
      "WhatsApp Business API automation flows",
      "Abandoned cart recovery reminders",
      "AI customer support & FAQ handling",
      "Automated lead qualification & tagging",
      "Customer follow-up & retention sequences",
      "CRM segmentation & automated reporting",
    ],
    featuresBn: [
      "হোয়াটসঅ্যাপ বিজনেস API অটোমেশন ফ্লো",
      "অ্যাবান্ডন্ড কার্ট রিকভারি রিমাইন্ডার",
      "এআই কাস্টমার সাপোর্ট ও প্রোডাক্ট তথ্য",
      "অটোমেটেড লিড কোয়ালিফিকেশন ও ট্যাগিং",
      "কাস্টমার ফলো-আপ ও রিটেনশন মেসেজ",
      "CRM সেগমেন্টেশন ও অটোমেটেড রিপোর্টিং",
    ],
    methodology: {
      whatIsIt:
        "AI-powered omnichannel marketing automation connecting WhatsApp Business, Messenger, website carts, and your CRM into automated revenue-recovery workflows.",
      whatIsItBn:
        "হোয়াটসঅ্যাপ বিজনেস, মেসেঞ্জার, ওয়েবসাইট কার্ট এবং CRM-কে একসাথে সংযুক্ত করা বুদ্ধিমান মার্কেটিং অটোমেশন সিস্টেম।",
      whyNeeded:
        "Delayed manual replies lose hot leads within minutes, and unfollowed abandoned carts represent immediate lost ad spend.",
      whyNeededBn:
        "দ্রুত রিপ্লাই না দিলে আগ্রহী ক্রেতা অন্য ব্র্যান্ডে চলে যায় এবং অসম্পূর্ণ কার্ট ফলো-আপ না করলে অ্যাড বাজেট অপচয় হয়।",
      howWeExecute:
        "We deploy trigger-based abandoned cart nudges, automated COD confirmation prompts, VIP/repeat buyer segments, and scheduled KPI summary alerts.",
      howWeExecuteBn:
        "কার্ট ত্যাগ করলে অটো রিমাইন্ডার, COD কনফার্মেশন প্রম্পট, কাস্টমার সেগমেন্টেশন এবং দৈনিক রিপোর্টিং ট্রিগার সেটআপ করা হয়।",
      tools: "WhatsApp Business Cloud API, n8n, Make, Meta Messenger Automation, WooCommerce/Shopify Webhooks, CRM Pipelines",
      toolsBn: "WhatsApp Business API, n8n, Make, Messenger অটোমেশন ও ওয়েবসাইট ওয়েবহুক",
      optimizationProcess:
        "Monitoring message open/reply rates, cart recovery conversion lift, and prompt-tuning AI fallback accuracy for Bangla, English, and Banglish.",
      optimizationProcessBn:
        "মেসেজ ওপেন ও রিপ্লাই রেট, কার্ট রিকভারি কনভার্সন এবং বাংলা-ইংরেজি-বাংলিশ রেসপন্স মান নিয়মিত উন্নত করা।",
      kpis: "First Response Time (<10s), Abandoned Cart Recovery Rate, Lead Qualification Rate, Automated Ticket Resolution, Repeat Revenue",
      kpisBn: "রিপ্লাই সময়, অ্যাবান্ডন্ড কার্ট রিকভারি রেট, লিড যাচাইয়ের হার ও রিপিট সেলস",
      expectedImpact:
        "Faster speed-to-lead, recovered revenue from abandoned checkouts, and lower manual inbox workload for sales staff.",
      expectedImpactBn:
        "তাৎক্ষণিক কাস্টমার রিপ্লাই, অসম্পূর্ণ কার্ট থেকে বাড়তি বিক্রি এবং সেলস টিমের কাজের চাপ হ্রাস।",
    },
  },
  {
    id: "ecom-ads",
    category: "E-Commerce Growth Management",
    categoryBn: "ই-কমার্স গ্রোথ ম্যানেজমেন্ট",
    title: "E-commerce Ads & Retention Scaling",
    titleBn: "ই-কমার্স অ্যাডস ও রিটেনশন স্কেলিং",
    description:
      "Full-funnel e-commerce growth combining Advantage+ Shopping, Dynamic Catalog Ads, customer acquisition optimization, and customer retention strategies.",
    descriptionBn:
      "Advantage+ শপিং, ডাইনামিক ক্যাটালগ বিজ্ঞাপন, কাস্টমার অ্যাকুইজিশন ও রিপিট কাস্টমার রিটেনশন কৌশলের সমন্বয়ে ই-কমার্স স্কেলিং।",
    benefits:
      "Balances new customer acquisition with repeat-buyer retention so store growth compounds instead of relying solely on first-time cold traffic.",
    benefitsBn:
      "নতুন ক্রেতা আনার পাশাপাশি পুরনো ক্রেতাদের রিপিট অর্ডার বাড়িয়ে আপনার ই-কমার্স ব্র্যান্ডকে দীর্ঘমেয়াদী লাভজনক স্কেলে নিয়ে যায়।",
    image: "/images/services/ecom-ads.webp",
    iconKey: "ecom-ads",
    features: [
      "Meta Advantage+ Shopping campaigns",
      "Dynamic Product Catalog (DPA) scaling",
      "Cross-sell & post-purchase retention loops",
      "Multi-channel Meta + Google + TikTok mix",
      "CPA, MER & ROAS bid governance",
      "Seasonal Eid, Winter & Flash Sale playbooks",
    ],
    featuresBn: [
      "মেটা Advantage+ শপিং ক্যাম্পেইন",
      "ডাইনামিক প্রোডাক্ট ক্যাটালগ (DPA) স্কেলিং",
      "ক্রস-সেল ও রিপিট পারচেজ রিটেনশন",
      "মেটা + গুগল + টিকটক সমন্বিত ক্যাম্পেইন",
      "CPA, MER ও ROAS বিড পরিচালনা",
      "সিজনাল ও ফ্ল্যাশ-সেল গ্রোথ প্লেবুক",
    ],
    methodology: {
      whatIsIt:
        "Comprehensive multi-channel paid acquisition and repeat-customer retention architecture specifically for WooCommerce, Shopify, and custom online stores.",
      whatIsItBn:
        "WooCommerce, Shopify ও কাস্টম অনলাইন স্টোরের জন্য নতুন ক্রেতা অ্যাকুইজিশন ও রিপিট সেলস বৃদ্ধির পূর্ণাঙ্গ বিজ্ঞাপন কাঠামো।",
      whyNeeded:
        "Scaling ad budgets blindly spikes CPA. Sustainable e-commerce growth requires synchronized catalog feeds, offer structuring, and repeat-buyer monetization.",
      whyNeededBn:
        "পরিকল্পনাহীন বাজেট বাড়ালে CPA বেড়ে যায়; টেকসই স্কেলিংয়ের জন্য ক্যাটালগ ফিড, অফার ও রিটেনশন সমন্বয় জরুরি।",
      howWeExecute:
        "We segment hero vs high-margin SKUs, build DPA retargeting, run seasonal promotional sprints, and sync post-purchase VIP flows.",
      howWeExecuteBn:
        "বেস্টসেলার ও হাই-মার্জিন পণ্য আলাদা করে DPA রিটার্গেটিং, সিজনাল ক্যাম্পেইন এবং রিপিট বায়ার ফানেল চালু করা হয়।",
      tools: "Meta Advantage+ Shopping, Product Catalog Feeds, Google Shopping, TikTok Catalog Ads, CAPI & GA4",
      toolsBn: "Meta Advantage+, প্রোডাক্ট ক্যাটালগ ফিড, গুগল শপিং, টিকটক ক্যাটালগ ও CAPI/GA4",
      optimizationProcess:
        "Daily SKU-level margin and ROAS reviews, catalog feed error checks, and disciplined 15–20% scaling steps on winning ad sets.",
      optimizationProcessBn:
        "দৈনিক SKU-ভিত্তিক ROAS পর্যালোচনা, ক্যাটালগ ফিড চেক এবং লাভজনক সেটে ধাপে ধাপে বাজেট বৃদ্ধি।",
      kpis: "Store Blended ROAS, New vs Returning Customer Ratio, Purchase Volume, Average Order Value (AOV), MER",
      kpisBn: "স্টোর ROAS, নতুন বনাম রিপিট কাস্টমার অনুপাত, অর্ডার সংখ্যা ও এভারেজ অর্ডার ভ্যালু (AOV)",
      expectedImpact:
        "Predictable store scaling with higher average order value and repeat purchases supporting front-end ad acquisition.",
      expectedImpactBn:
        "উচ্চতর AOV ও রিপিট বিক্রির সহায়তায় স্থিতিশীল ও পূর্বাভাসযোগ্য ই-কমার্স গ্রোথ।",
    },
  },
  {
    id: "analytics",
    category: "Server-Side Tracking & Attribution",
    categoryBn: "সার্ভার-সাইড ট্র্যাকিং ও অ্যাট্রিবিউশন",
    title: "Marketing Analytics & Server-Side Tracking",
    titleBn: "মার্কেটিং অ্যানালিটিক্স ও সার্ভার-সাইড ট্র্যাকিং",
    description:
      "First-party conversion tracking via Meta Pixel + Conversions API (CAPI), Google Analytics 4 (GA4), server-side Google Tag Manager (sGTM), and marketing attribution.",
    descriptionBn:
      "মেটা পিক্সেল + সার্ভার-সাইড CAPI, গুগল অ্যানালিটিক্স ৪ (GA4), সার্ভার-সাইড GTM (sGTM) এবং নির্ভুল মার্কেটিং অ্যাট্রিবিউশন সেটআপ।",
    benefits:
      "Protects ad performance against iOS privacy restrictions and browser ad blockers—giving Meta and Google algorithms verified purchase signals.",
    benefitsBn:
      "অ্যাড-ব্লকার ও ব্রাউজার সীমাবদ্ধতা অতিক্রম করে মেটা ও গুগলকে নির্ভুল ফার্স্ট-পার্টি পারচেজ ডেটা পাঠায়।",
    image: "/images/services/analytics.webp",
    iconKey: "analytics",
    features: [
      "Meta Pixel & Server-Side CAPI deduplication",
      "Server-Side Google Tag Manager (sGTM)",
      "Event Match Quality (EMQ 8.0+) optimization",
      "Google Analytics 4 (GA4) e-commerce funnel",
      "Cross-channel marketing attribution modeling",
      "Custom ROAS, CPA & ROI reporting views",
    ],
    featuresBn: [
      "মেটা পিক্সেল ও সার্ভার-সাইড CAPI ডি-ডুপ্লিকেশন",
      "সার্ভার-সাইড গুগল ট্যাগ ম্যানেজার (sGTM)",
      "ইভেন্ট ম্যাচ কোয়ালিটি (EMQ 8.0+) অপটিমাইজেশন",
      "গুগল অ্যানালিটিক্স ৪ (GA4) ই-কমার্স ফানেল",
      "মাল্টি-চ্যানেল মার্কেটিং অ্যাট্রিবিউশন মডেল",
      "কাস্টম ROAS, CPA ও ROI রিপোর্টিং ভিউ",
    ],
    methodology: {
      whatIsIt:
        "Technical server-side telemetry engineering ensuring every ViewContent, AddToCart, InitiateCheckout, Lead, and Purchase event is accurately captured and attributed.",
      whatIsItBn:
        "ViewContent থেকে Purchase পর্যন্ত প্রতিটি ই-কমার্স ইভেন্ট নির্ভুলভাবে পরিমাপ করার সার্ভার-সাইড ট্র্যাকিং আর্কিটেকচার।",
      whyNeeded:
        "Browser-only pixels miss 20–35% of conversions due to ad blockers and cookie restrictions, blinding ad algorithms and under-reporting ROAS.",
      whyNeededBn:
        "শুধু ব্রাউজার পিক্সেলে ২০-৩৫% কনভার্সন ডেটা হারিয়ে যায়, ফলে অ্যালগরিদম ভুল শিখে এবং খরচ বেড়ে যায়।",
      howWeExecute:
        "We configure custom first-party tracking subdomains, sGTM containers, unique event_id deduplication, and hashed user parameters (phone/email/fbp/fbc).",
      howWeExecuteBn:
        "ফার্স্ট-পার্টি সাবডোমেইন, sGTM কন্টেইনার, ইউনিক event_id ডি-ডুপ্লিকেশন এবং হ্যাশড কাস্টমার ডেটা প্যারামিটার সেটআপ করা হয়।",
      tools: "Server-Side GTM (Stape/Cloud), Meta Events Manager & CAPI, GA4, Google Tag Manager, Looker Studio",
      toolsBn: "Server-Side GTM, Meta Events Manager ও CAPI, GA4, GTM ও Looker Studio",
      optimizationProcess:
        "Continuous diagnostics on event deduplication health, EMQ scores, payload latency, and GA4-vs-CRM order reconciliation.",
      optimizationProcessBn:
        "ইভেন্ট ডি-ডুপ্লিকেশন, EMQ স্কোর ও ওয়েবসাইট বনাম অ্যানালিটিক্স অর্ডার সংখ্যার নিয়মিত মিল যাচাই।",
      kpis: "Event Match Quality (EMQ), Deduplication Accuracy, Signal Recovery Rate, Attribution Discrepancy (%)",
      kpisBn: "ইভেন্ট ম্যাচ কোয়ালিটি (EMQ), ডি-ডুপ্লিকেশন একুরেসি ও ডেটা রিকভারি রেট",
      expectedImpact:
        "Higher signal fidelity for bidding algorithms and trustworthy channel-level ROI numbers across all ad spend.",
      expectedImpactBn:
        "অ্যাড অ্যালগরিদমের জন্য আরও নিখুঁত ডেটা এবং প্রতিটি চ্যানেলের সঠিক ROI যাচাইয়ের সক্ষমতা।",
    },
  },
  {
    id: "strategy",
    category: "Growth Consulting & Roadmaps",
    categoryBn: "গ্রোথ কনসাল্টিং ও রোডম্যাপ",
    title: "Digital Marketing & E-Commerce Growth Strategy",
    titleBn: "ডিজিটাল মার্কেটিং ও ই-কমার্স গ্রোথ স্ট্র্যাটেজি",
    description:
      "Full-funnel growth architecture connecting customer acquisition, pricing & offer engineering, channel budgets, retention loops, and measurable unit economics.",
    descriptionBn:
      "কাস্টমার অ্যাকুইজিশন, অফার স্ট্রাকচার, বাজেট পরিকল্পনা, রিটেনশন এবং ইউনিট ইকোনমিক্সের সমন্বয়ে পূর্ণাঙ্গ গ্রোথ কৌশল।",
    benefits:
      "Eliminates scattered trial-and-error marketing with a cohesive blueprint tailored to your margins, seasonality, and growth stage.",
    benefitsBn:
      "এলোমেলো পরীক্ষা-নিরীক্ষার বদলে আপনার পণ্যের মার্জিন ও বাজার অনুযায়ী একটি সুস্পষ্ট গ্রোথ ব্লুপ্রিন্ট প্রদান করে।",
    image: "/images/services/strategy.webp",
    iconKey: "strategy",
    features: [
      "Market, competitor & offer positioning",
      "Full-funnel channel budget allocation",
      "Unit economics & break-even KPI modeling",
      "Customer retention & repeat-order playbook",
      "Creative & landing-page testing roadmap",
      "90-day scaling milestones & review cadence",
    ],
    featuresBn: [
      "মার্কেট, প্রতিযোগী ও অফার পজিশনিং",
      "ফুল-ফানেল চ্যানেল বাজেট বণ্টন",
      "ইউনিট ইকোনমিক্স ও ব্রেক-ইভেন KPI মডেল",
      "কাস্টমার রিটেনশন ও রিপিট-অর্ডার প্ল্যান",
      "ক্রিয়েটিভ ও ল্যান্ডিং পেজ টেস্টিং রোডম্যাপ",
      "৯০-দিনের স্কেলিং মাইলফলক ও রিভিউ",
    ],
    methodology: {
      whatIsIt:
        "Executive digital growth planning aligning paid media, organic channels, creative output, CRO, and financial targets into one actionable roadmap.",
      whatIsItBn:
        "পেইড মিডিয়া, এসইও, ক্রিয়েটিভ, CRO এবং ব্যবসায়িক লাভের লক্ষ্যমাত্রাকে একত্রে সাজানো কার্যকরি গ্রোথ রোডম্যাপ।",
      whyNeeded:
        "Running ads without aligned offers, unit economics, and funnel stages wastes budget on low-margin orders.",
      whyNeededBn:
        "সঠিক অফার ও ফানেল পরিকল্পনা ছাড়া শুধু অ্যাড চালালে কম মার্জিনের অর্ডারে বাজেট নষ্ট হয়।",
      howWeExecute:
        "We audit historical campaigns, competitor funnels, product margins, and audience segments before issuing a prioritized 90-day execution blueprint.",
      howWeExecuteBn:
        "পূর্বের ক্যাম্পেইন, প্রতিযোগী ফানেল ও প্রোডাক্ট মার্জিন অডিট করে ৯০ দিনের অগ্রাধিকারভিত্তিক রোডম্যাপ তৈরি করা হয়।",
      tools: "Meta Ad Library, Google Keyword Planner, GA4, Unit-Economics Models, Funnel Audits",
      toolsBn: "Meta Ad Library, Keyword Planner, GA4, ইউনিট-ইকোনমিক্স মডেল ও ফানেল অডিট",
      optimizationProcess:
        "Bi-weekly & monthly KPI checkpoint reviews adjusting channel spend split as product winners and seasonal demand shift.",
      optimizationProcessBn:
        "পাক্ষিক ও মাসিক KPI রিভিউয়ের মাধ্যমে চ্যানেল ও অফার কৌশল আপডেট।",
      kpis: "Marketing Efficiency Ratio (MER), CAC Payback, Channel Budget Utilization, Milestone Completion",
      kpisBn: "MER, CAC রিকভারি সময় ও গ্রোথ মাইলফলক অর্জন",
      expectedImpact:
        "Clear cross-team alignment, disciplined capital allocation, and faster execution without guesswork.",
      expectedImpactBn:
        "অনুমাননির্ভর খরচ বন্ধ করে শৃঙ্খলাবদ্ধ বাজেট ব্যবহার ও দ্রুত গ্রোথ বাস্তবায়ন।",
    },
  },
  {
    id: "seo",
    category: "Organic Search Growth",
    categoryBn: "অর্গানিক সার্চ গ্রোথ",
    title: "SEO Services (Technical, On-Page & Local)",
    titleBn: "এসইও সেবা (টেকনিক্যাল, অন-পেজ ও লোকাল SEO)",
    description:
      "Rank product pages, category hubs, and service websites on Google organically through technical SEO, schema markup, content architecture, and Local SEO.",
    descriptionBn:
      "টেকনিক্যাল SEO, স্কিমা মার্কআপ, কন্টেন্ট আর্কিটেকচার এবং লোকাল SEO-এর মাধ্যমে গুগলে অর্গানিক র‍্যাংকিং ও ফ্রি ট্রাফিক বৃদ্ধি।",
    benefits:
      "Builds compounding, high-intent organic search traffic that lowers your blended customer acquisition cost over time.",
    benefitsBn:
      "দীর্ঘমেয়াদে অর্গানিক সার্চ ট্রাফিক তৈরি করে, যা পেইড বিজ্ঞাপনের ওপর আপনার সম্পূর্ণ নির্ভরতা কমিয়ে দেয়।",
    image: "/images/services/seo.webp",
    iconKey: "seo",
    features: [
      "Technical SEO & Core Web Vitals audits",
      "E-commerce category & product SEO",
      "Schema.org & rich snippet markup",
      "English & Bengali commercial keyword mapping",
      "Local SEO & Google Business Profile",
      "Contextual authority link acquisition",
    ],
    featuresBn: [
      "টেকনিক্যাল SEO ও কোর ওয়েব ভাইটালস অডিট",
      "ই-কমার্স ক্যাটাগরি ও প্রোডাক্ট পেজ SEO",
      "Schema.org ও রিচ স্নিপেট মার্কআপ",
      "বাংলা ও ইংরেজি কমার্শিয়াল কিওয়ার্ড ম্যাপিং",
      "লোকাল SEO ও গুগল বিজনেস প্রোফাইল",
      "মানসম্মত অথরিটি ব্যাকলিংক বিল্ডিং",
    ],
    methodology: {
      whatIsIt:
        "Search engine optimization engineered to improve crawlability, topical relevance, structured data, and organic commercial rankings on Google.",
      whatIsItBn:
        "গুগলে টেকনিক্যাল পারফরম্যান্স, প্রাসঙ্গিক কন্টেন্ট ও স্ট্রাকচার্ড ডেটার মাধ্যমে অর্গানিক র‍্যাংকিং বৃদ্ধির প্রক্রিয়া।",
      whyNeeded:
        "Paid ads stop delivering the moment spend pauses; SEO builds durable search equity for high-intent buyers actively looking for your products.",
      whyNeededBn:
        "পেইড অ্যাড বন্ধ করলে ট্রাফিক থেমে যায়, কিন্তু SEO দীর্ঘস্থায়ী অর্গানিক ক্রেতা এনে দেয়।",
      howWeExecute:
        "We resolve crawl/indexing bottlenecks, implement Product/FAQ/LocalBusiness JSON-LD, optimize collection pages, and publish targeted guides.",
      howWeExecuteBn:
        "ক্রল এরর সমাধান, JSON-LD স্কিমা ইমপ্লিমেন্টেশন, ক্যাটাগরি পেজ অপটিমাইজেশন ও সার্চ-ইনটেন্ট কন্টেন্ট প্রকাশ করা হয়।",
      tools: "Google Search Console, GA4, Screaming Frog, Ahrefs/Semrush Workflows, PageSpeed Insights",
      toolsBn: "Google Search Console, GA4, ক্রল অডিট টুলস এবং PageSpeed Insights",
      optimizationProcess:
        "Monthly ranking & Search Console CTR reviews, internal-linking expansion, and content refresh cycles.",
      optimizationProcessBn:
        "মাসিক র‍্যাংকিং ও সার্চ কনসোল CTR পর্যালোচনা এবং ইন্টারনাল লিংকিং আপডেট।",
      kpis: "Organic Clicks & Impressions, Non-Branded Keyword Rankings, Organic Revenue/Leads, Core Web Vitals Pass Rate",
      kpisBn: "অর্গানিক ক্লিক, কিওয়ার্ড র‍্যাংকিং, অর্গানিক লিড/বিক্রি এবং কোর ওয়েব ভাইটালস",
      expectedImpact:
        "Compounding organic visibility and lower blended CPA across paid and organic acquisition.",
      expectedImpactBn:
        "সময়ের সাথে অর্গানিক ভিজিটর বৃদ্ধি ও সামগ্রিক কাস্টমার অ্যাকুইজিশন খরচ হ্রাস।",
    },
  },
  {
    id: "lead-gen",
    category: "B2B & B2C Lead Acquisition",
    categoryBn: "B2B ও B2C লিড অ্যাকুইজিশন",
    title: "Lead Generation Campaigns",
    titleBn: "লিড জেনারেশন ক্যাম্পেইন",
    description:
      "Predictable, high-intent lead acquisition funnels across Meta Instant Forms, Messenger/WhatsApp flows, Google Search Ads, and custom landing pages.",
    descriptionBn:
      "মেটা ইনস্ট্যান্ট ফর্ম, হোয়াটসঅ্যাপ ফানেল, গুগল সার্চ এবং কাস্টম ল্যান্ডিং পেজের মাধ্যমে কোয়ালিফাইড B2B ও B2C লিড জেনারেশন।",
    benefits:
      "Filters out low-intent inquiries using qualifying logic and routes verified buyer contacts straight to your sales team in real time.",
    benefitsBn:
      "সঠিক প্রশ্ন ও ফিল্টারিংয়ের মাধ্যমে অপ্রয়োজনীয় লিড বাদ দিয়ে প্রকৃত আগ্রহী ক্রেতাদের তথ্য সরাসরি আপনার সেলস টিমে পৌঁছে দেয়।",
    image: "/images/services/lead-gen.webp",
    iconKey: "lead-gen",
    features: [
      "Meta Higher-Intent Instant Forms",
      "WhatsApp & Messenger qualification flows",
      "Google Search commercial lead capture",
      "Conversion-focused landing page funnels",
      "Real-time CRM & Google Sheet sync",
      "Lead quality scoring & CPL optimization",
    ],
    featuresBn: [
      "মেটা হাই-ইন্টেন্ট ইনস্ট্যান্ট ফর্ম",
      "হোয়াটসঅ্যাপ ও মেসেঞ্জার কোয়ালিফিকেশন ফ্লো",
      "গুগল সার্চ কমার্শিয়াল লিড ক্যাপচার",
      "কনভার্সন-কেন্দ্রিক ল্যান্ডিং পেজ ফানেল",
      "রিয়েল-টাইম CRM ও গুগল শিট সিঙ্ক",
      "লিড কোয়ালিটি স্কোরিং ও CPL অপটিমাইজেশন",
    ],
    methodology: {
      whatIsIt:
        "Targeted inquiry generation systems built to capture qualified phone numbers, emails, and consultation bookings for service, education, real estate, and B2B brands.",
      whatIsItBn:
        "সার্ভিস, রিয়েল এস্টেট, শিক্ষা ও B2B ব্যবসার জন্য যাচাইকৃত ফোন নম্বর ও কনসালটেশন বুকিং সংগ্রহের ফানেল।",
      whyNeeded:
        "Cheap unverified leads waste sales team hours. Proper intent friction and instant CRM routing dramatically improve close rates.",
      whyNeededBn:
        "সস্তা কিন্তু অনাগ্রহী লিড সেলস টিমের সময় নষ্ট করে; ফিল্টারড ফানেল ও দ্রুত কলব্যাক ক্লোজিং রেট বাড়ায়।",
      howWeExecute:
        "We add conditional qualifier questions, sync webhooks directly into Sheets/CRM, and pass CRM conversion feedback back via CAPI.",
      howWeExecuteBn:
        "ফর্মে প্রি-কোয়ালিফাইং প্রশ্ন, ওয়েবহুকের মাধ্যমে তাৎক্ষণিক CRM সিঙ্ক এবং CAPI কনভার্সন ফিডব্যাক যুক্ত করা হয়।",
      tools: "Meta Lead Ads, Google Search Ads, n8n/Make Webhooks, Google Sheets/CRM, Conversions API",
      toolsBn: "Meta Lead Ads, Google Search, n8n/Make ওয়েবহুক, CRM ও CAPI",
      optimizationProcess:
        "Tracking Lead-to-Qualified-Lead and Lead-to-Sale ratios alongside CPL rather than optimizing for raw form volume alone.",
      optimizationProcessBn:
        "শুধু CPL নয় বরং লিড থেকে প্রকৃত বিক্রির অনুপাত অনুযায়ী টার্গেটিং ও ফর্ম অপটিমাইজেশন।",
      kpis: "Cost per Lead (CPL), Qualified Lead Rate (%), Speed-to-Lead, Appointment Show Rate, Cost per Closed Deal",
      kpisBn: "CPL, কোয়ালিফাইড লিড রেট (%), রেসপন্স সময় ও কস্ট-পার-ক্লোজড ডিল",
      expectedImpact:
        "Higher sales-team close efficiency and a consistent daily pipeline of qualified buyer inquiries.",
      expectedImpactBn:
        "সেলস টিমের ক্লোজিং হার বৃদ্ধি ও নিয়মিত কোয়ালিফাইড ক্রেতার প্রবাহ।",
    },
  },
  {
    id: "branding",
    category: "Brand Identity & Visual Systems",
    categoryBn: "ব্র্যান্ড আইডেন্টিটি ও ডিজাইন সিস্টেম",
    title: "Branding & Visual Identity Design",
    titleBn: "ব্র্যান্ডিং ও ভিজ্যুয়াল আইডেন্টিটি ডিজাইন",
    description:
      "Cohesive brand identities, logos, typography, packaging, and modular social/ad design systems that build instant recognition and buyer confidence.",
    descriptionBn:
      "আধুনিক লোগো, ব্র্যান্ড গাইডলাইন, প্যাকেজিং ও বিজ্ঞাপন টেমপ্লেট যা ক্রেতাদের প্রথম দর্শনেই বিশ্বাস ও ব্র্যান্ড পরিচিতি গড়ে তোলে।",
    benefits:
      "Trusted brands command stronger click-through rates, better pricing power, and higher repeat purchase recall.",
    benefitsBn:
      "শক্তিশালী ব্র্যান্ড ভিজ্যুয়াল বিজ্ঞাপনের ক্লিক-থ্রু রেট বাড়ায় এবং ক্রেতাদের মনে স্থায়ী আস্থা তৈরি করে।",
    image: "/images/services/branding.webp",
    iconKey: "branding",
    features: [
      "Logo & brand mark architecture",
      "Brand guidelines & color/type systems",
      "E-commerce packaging & unboxing inserts",
      "Modular social & ad design templates",
      "Storefront & marketplace banner kits",
      "Sales decks & company profiles",
    ],
    featuresBn: [
      "লোগো ও ব্র্যান্ড মার্ক ডিজাইন",
      "ব্র্যান্ড গাইডলাইন ও কালার-টাইপোগ্রাফি সিস্টেম",
      "ই-কমার্স প্যাকেজিং ও থ্যাংক-ইউ কার্ড",
      "মডুলার সোশ্যাল ও অ্যাড ডিজাইন টেমপ্লেট",
      "স্টোরফ্রন্ট ও মার্কেটপ্লেস ব্যানার কিট",
      "সেলস ডেক ও কোম্পানি প্রোফাইল",
    ],
    methodology: {
      whatIsIt:
        "Visual identity engineering transforming generic pages into memorable, trustworthy retail or corporate brands.",
      whatIsItBn:
        "সাধারণ অনলাইন শপ বা ব্যবসাকে একটি বিশ্বাসযোগ্য ও স্বতন্ত্র ব্র্যান্ডে রূপান্তর করার ভিজ্যুয়াল সিস্টেম।",
      whyNeeded:
        "In crowded Facebook feeds, inconsistent visuals look untrustworthy and force businesses to compete only on discounts.",
      whyNeededBn:
        "অগোছালো ডিজাইনের কারণে ক্রেতারা অর্ডার করতে দ্বিধা করে এবং ব্র্যান্ডকে শুধু ডিসকাউন্টের ওপর নির্ভর করতে হয়।",
      howWeExecute:
        "We craft brand positioning, scalable vector marks, color/font rules, packaging layouts, and reusable ad design kits.",
      howWeExecuteBn:
        "ব্র্যান্ড পজিশনিং অনুযায়ী ভেক্টর লোগো, কালার-ফন্ট সিস্টেম, প্যাকেজিং ও ব্যবহারযোগ্য অ্যাড কিট তৈরি করা হয়।",
      tools: "Adobe Illustrator, Figma, Adobe Photoshop, Brand Style Systems",
      toolsBn: "Adobe Illustrator, Figma, Photoshop এবং ব্র্যান্ড স্টাইল গাইড",
      optimizationProcess:
        "Testing ad visual templates and packaging touchpoints against CTR, trust perception, and repeat brand recall.",
      optimizationProcessBn:
        "বিজ্ঞাপনের ক্লিক-রেট ও ক্রেতাদের রেসপন্স অনুযায়ী ভিজ্যুয়াল সিস্টেম পরিমার্জন।",
      kpis: "Brand Ad CTR, Direct/Branded Search Lift, Creative Production Turnaround, Visual Consistency",
      kpisBn: "ব্র্যান্ড অ্যাড CTR, ব্র্যান্ডেড সার্চ বৃদ্ধি ও ডিজাইন প্রোডাকশন গতি",
      expectedImpact:
        "Distinctive market positioning, faster creative assembly, and stronger buyer trust before checkout.",
      expectedImpactBn:
        "বাজারে আলাদা ব্র্যান্ড পরিচিতি, দ্রুত ক্রিয়েটিভ উৎপাদন এবং ক্রেতাদের বাড়তি আস্থা।",
    },
  },
  {
    id: "content",
    category: "Content & Video Storytelling",
    categoryBn: "কন্টেন্ট ও ভিডিও স্টোরিটেলিং",
    title: "Content & Video Production",
    titleBn: "কন্টেন্ট ও ভিডিও প্রোডাকশন",
    description:
      "Social reels, product explainers, motion graphics, copywriting, and educational content that engage organic audiences and warm paid remarketing pools.",
    descriptionBn:
      "সোশ্যাল রিলস, প্রোডাক্ট এক্সপ্লেইনার, মোশন গ্রাফিক্স এবং কপিরাইটিং যা অর্গানিক এনগেজমেন্ট বাড়ায় এবং রিটার্গেটিং অডিয়েন্স তৈরি করে।",
    benefits:
      "Consistent video and editorial storytelling builds pre-purchase familiarity and lowers top-of-funnel education friction.",
    benefitsBn:
      "ধারাবাহিক ভিডিও ও কন্টেন্ট ক্রেতাদের পণ্য সম্পর্কে স্বচ্ছ ধারণা দেয় এবং অর্ডারের সিদ্ধান্ত সহজ করে।",
    image: "/images/services/content.webp",
    iconKey: "content",
    features: [
      "Short-form Reels & TikTok video edits",
      "Product explainers & motion graphics",
      "Bilingual Bangla & English copywriting",
      "Monthly social content calendars",
      "SEO blogs & buying-guide articles",
      "Retargeting-ready video assets",
    ],
    featuresBn: [
      "শর্ট-ফর্ম রিলস ও টিকটক ভিডিও এডিটিং",
      "প্রোডাক্ট এক্সপ্লেইনার ও মোশন গ্রাফিক্স",
      "বাংলা ও ইংরেজি সেলস কপিরাইটিং",
      "মাসিক সোশ্যাল কন্টেন্ট ক্যালেন্ডার",
      "এসইও ব্লগ ও বায়িং-গাইড আর্টিকেল",
      "রিটার্গেটিং-উপযোগী ভিডিও অ্যাসেট",
    ],
    methodology: {
      whatIsIt:
        "Ongoing organic and campaign video, motion, and written content production aligned with product launches and seasonal demand.",
      whatIsItBn:
        "প্রোডাক্ট লঞ্চ ও সিজনাল চাহিদা অনুযায়ী নিয়মিত ভিডিও, মোশন গ্রাফিক্স ও লিখিত কন্টেন্ট প্রোডাকশন।",
      whyNeeded:
        "Dead or inactive social pages hurt conversion when ad clickers inspect your profile before placing an order.",
      whyNeededBn:
        "অ্যাড দেখে পেজে আসা ক্রেতারা নিয়মিত ও মানসম্মত পোস্ট না দেখলে অর্ডার করতে ভরসা পান না।",
      howWeExecute:
        "We build monthly content themes mixing educational reels, behind-the-scenes proof, product demonstrations, and bilingual captions.",
      howWeExecuteBn:
        "মাসিক কন্টেন্ট ক্যালেন্ডারে প্রোডাক্ট ডেমো, কাস্টমার প্রুফ ও তথ্যবহুল ক্যাপশন সমন্বয় করে প্রকাশ করা হয়।",
      tools: "Premiere Pro, After Effects, CapCut Pro, Content Calendars, SEO Editorial Workflows",
      toolsBn: "Premiere Pro, After Effects, CapCut ও কন্টেন্ট ক্যালেন্ডার",
      optimizationProcess:
        "Monthly engagement, watch-time, and profile-visit attribution tracking to double down on high-retention topics.",
      optimizationProcessBn:
        "মাসিক এনগেজমেন্ট, ওয়াচ-টাইম ও প্রোফাইল ভিজিট ডেটা দেখে সেরা টপিক নির্বাচন।",
      kpis: "Video Completion Rate, Organic Reach, Engagement Rate, Profile-to-Message / Site Clicks",
      kpisBn: "ভিডিও ওয়াচ-টাইম, অর্গানিক রিচ, এনগেজমেন্ট ও প্রোফাইল ক্লিক",
      expectedImpact:
        "Warmer custom audiences for retargeting ads and stronger brand credibility across social channels.",
      expectedImpactBn:
        "রিটার্গেটিংয়ের জন্য শক্তিশালী ওয়ার্ম অডিয়েন্স ও সোশ্যাল পেজে বাড়তি বিশ্বাসযোগ্যতা।",
    },
  },
  {
    id: "automation",
    category: "Operations & CRM Integration",
    categoryBn: "অপারেশন ও CRM ইন্টিগ্রেশন",
    title: "Business Process Automation",
    titleBn: "বিজনেস প্রসেস অটোমেশন",
    description:
      "Connect your store, CRM, ad leads, courier systems, Google Sheets, invoicing, and automated performance reports into zero-friction pipelines.",
    descriptionBn:
      "আপনার স্টোর, CRM, অ্যাড লিড, কুরিয়ার সিস্টেম, গুগল শিট ও অটোমেটেড পারফরম্যান্স রিপোর্টিংকে এক সূতোয় সংযুক্ত করুন।",
    benefits:
      "Eliminates copy-paste order entry mistakes, syncs customer segments automatically, and frees hours of daily operations work.",
    benefitsBn:
      "ম্যানুয়াল ডেটা এন্ট্রির ভুল দূর করে, কাস্টমার সেগমেন্ট স্বয়ংক্রিয়ভাবে আপডেট করে এবং প্রতিদিন বহু ঘণ্টা সময় বাঁচায়।",
    image: "/images/services/automation.webp",
    iconKey: "automation",
    features: [
      "n8n, Make & Zapier workflow orchestration",
      "CRM integration & customer segmentation",
      "Ad-lead & order webhook syncing",
      "Courier status & automated SMS/WhatsApp alerts",
      "Automated daily/weekly KPI reporting",
      "Invoice & inventory notification bridges",
    ],
    featuresBn: [
      "n8n, Make ও Zapier ওয়ার্কফ্লো অটোমেশন",
      "CRM ইন্টিগ্রেশন ও কাস্টমার সেগমেন্টেশন",
      "অ্যাড লিড ও অর্ডার ওয়েবহুক সিঙ্ক",
      "কুরিয়ার স্ট্যাটাস ও অটোমেটেড নোটিফিকেশন",
      "অটোমেটেড দৈনিক/সাপ্তাহিক KPI রিপোর্টিং",
      "ইনভয়েস ও ইনভেন্টরি অ্যালার্ট ব্রিজ",
    ],
    methodology: {
      whatIsIt:
        "Backend workflow engineering connecting marketing, sales, fulfillment, and reporting software via APIs and webhooks.",
      whatIsItBn:
        "API ও ওয়েবহুকের মাধ্যমে মার্কেটিং, সেলস, ডেলিভারি এবং রিপোর্টিং সফটওয়্যারগুলোর স্বয়ংক্রিয় সংযোগ।",
      whyNeeded:
        "Manual spreadsheet copying delays order confirmation, drops lead follow-ups, and obscures live delivery and ad reporting.",
      whyNeededBn:
        "হাতে হাতে শিটে এন্ট্রি করার কারণে অর্ডার কনফার্মেশন ও রিপোর্টিংয়ে দেরি এবং ভুল হয়।",
      howWeExecute:
        "We map bottlenecks across ad forms, checkout, courier booking, and CRM—deploying fault-tolerant automated nodes with error alerts.",
      howWeExecuteBn:
        "অ্যাড ফর্ম, চেকআউট, কুরিয়ার বুকিং ও CRM-এর ধাপগুলো ম্যাপ করে নির্ভরযোগ্য অটোমেটেড পাইপলাইন তৈরি করা হয়।",
      tools: "n8n, Make (Integromat), REST APIs, Webhooks, Google Sheets API, Courier & CRM APIs",
      toolsBn: "n8n, Make, REST API, Webhooks, Google Sheets ও CRM/কুরিয়ার API",
      optimizationProcess:
        "Automated execution log checks, retry logic tuning, and incremental addition of new customer lifecycle triggers.",
      optimizationProcessBn:
        "অটোমেশন লগ পর্যবেক্ষণ, এরর রিট্রাই টিউনিং এবং নতুন ট্রিগার যুক্ত করা।",
      kpis: "Sync Latency (<5s), Manual Hours Saved Weekly, Order Processing Accuracy, Automated Report Delivery",
      kpisBn: "ডেটা সিঙ্ক গতি, সাপ্তাহিক সময় সাশ্রয় ও অর্ডার প্রসেসিং নির্ভুলতা",
      expectedImpact:
        "Near-instant order & lead routing, cleaner CRM hygiene, and zero missed manual handoffs.",
      expectedImpactBn:
        "তাৎক্ষণিক অর্ডার ও লিড প্রসেসিং, নির্ভুল CRM ডেটা এবং ম্যানুয়াল কাজের ভুল শূন্যে নামানো।",
    },
  },
  {
    id: "ai-agent",
    category: "Autonomous Sales & Support Agents",
    categoryBn: "স্বয়ংক্রিয় এআই সেলস ও সাপোর্ট এজেন্ট",
    title: "AI Agent Build",
    titleBn: "এআই এজেন্ট বিল্ড",
    description:
      "Deploy intelligent AI sales, lead-qualification, and order-taking agents trained on your catalog and SOPs—fluent in Bangla, English, and Banglish.",
    descriptionBn:
      "আপনার প্রোডাক্ট ক্যাটালগ অনুযায়ী প্রশিক্ষিত বাংলা, ইংরেজি ও বাংলিশে দক্ষ স্বয়ংক্রিয় এআই সেলস ও অর্ডার এজেন্ট।",
    benefits:
      "Qualifies buyer intent, answers sizing/pricing/delivery questions accurately 24/7, and hands hot orders directly to your team or checkout.",
    benefitsBn:
      "রাত-দিন ২৪ ঘণ্টা ক্রেতার সাইজ, দাম ও ডেলিভারি সংক্রান্ত প্রশ্নের সঠিক উত্তর দিয়ে অর্ডার নিশ্চিত করতে সহায়তা করে।",
    image: "/images/services/ai-agent.webp",
    iconKey: "ai-agent",
    features: [
      "Bangla, English & Banglish conversational AI",
      "Catalog & SOP knowledge-base (RAG) training",
      "Automated lead qualification & order intake",
      "Messenger, WhatsApp & Web chat deployment",
      "Smart escalation to human agents",
      "Guardrailed pricing & policy accuracy",
    ],
    featuresBn: [
      "বাংলা, ইংরেজি ও বাংলিশে দক্ষ কথোপকথন",
      "প্রোডাক্ট ক্যাটালগ ও নলেজ-বেস (RAG) ট্রেনিং",
      "অটোমেটেড লিড যাচাই ও অর্ডার গ্রহণ",
      "মেসেঞ্জার, হোয়াটসঅ্যাপ ও ওয়েব ইন্টিগ্রেশন",
      "প্রয়োজনে হিউম্যান এজেন্টে হ্যান্ডওভার",
      "সঠিক মূল্য ও নীতিমালা ভিত্তিক উত্তর",
    ],
    methodology: {
      whatIsIt:
        "Custom retrieval-augmented AI agents built on your verified SKU catalog, pricing, and delivery rules to converse naturally with shoppers.",
      whatIsItBn:
        "আপনার পণ্যের ক্যাটালগ, মূল্য ও ডেলিভারি নিয়মের ওপর ভিত্তি করে তৈরি কাস্টম RAG এআই এজেন্ট।",
      whyNeeded:
        "Rigid keyword bots frustrate customers; modern Bangladeshi buyers write in mixed Bangla, English, and Banglish asking complex product questions.",
      whyNeededBn:
        "সাধারণ বাটন-বট ক্রেতাদের প্রশ্নের উত্তর দিতে পারে না, বিশেষ করে বাংলিশ ভাষায় জটিল প্রশ্ন সামলাতে AI এজেন্ট প্রয়োজন।",
      howWeExecute:
        "We structure your product sheets & FAQs into a clean knowledge base, configure system guardrails, connect messaging channels, and test edge cases.",
      howWeExecuteBn:
        "প্রোডাক্ট ডেটা ও FAQ সাজিয়ে নলেজ-বেস তৈরি, গার্ডরেইল সেটআপ এবং মেসেজিং চ্যানেলে যুক্ত করে টেস্টিং করা হয়।",
      tools: "LLM Orchestration, RAG Vector Stores, WhatsApp & Messenger APIs, Function/Webhook Calling",
      toolsBn: "LLM Orchestration, RAG নলেজ-বেস, হোয়াটসঅ্যাপ/মেসেঞ্জার API ও ওয়েবহুক",
      optimizationProcess:
        "Reviewing real conversation transcripts weekly to tighten answers, update out-of-stock SKUs, and raise order-capture rates.",
      optimizationProcessBn:
        "সাপ্তাহিক চ্যাট ট্রান্সক্রিপ্ট পর্যালোচনা করে উত্তরের মান ও অর্ডার কনভার্সন উন্নত করা।",
      kpis: "Autonomous Resolution Rate, Qualified Order Capture Rate, Response Speed, Human Escalation Rate",
      kpisBn: "স্বয়ংক্রিয় সমাধান হার, অর্ডার ক্যাপচার রেট ও রেসপন্স গতি",
      expectedImpact:
        "24/7 conversion coverage during late-night ad traffic and structured order intake ready for verification.",
      expectedImpactBn:
        "রাতের অ্যাড ট্রাফিকেও একটি ইনকোয়ারিও মিস না হওয়া এবং যাচাইকৃত অর্ডার ডেটা সংগ্রহ।",
    },
  },
  {
    id: "web-app",
    category: "Custom Platforms & SaaS",
    categoryBn: "কাস্টম ওয়েব অ্যাপ ও SaaS",
    title: "Web App & Software Development",
    titleBn: "ওয়েব অ্যাপ ও সফটওয়্যার ডেভেলপমেন্ট",
    description:
      "Full-stack custom web applications, merchant portals, internal ERP/courier dashboards, and SaaS MVPs engineered with Next.js, React, and scalable databases.",
    descriptionBn:
      "Next.js ও React দিয়ে নির্মিত কাস্টম ওয়েব অ্যাপ্লিকেশন, মার্চেন্ট পোর্টাল, কুরিয়ার ড্যাশবোর্ড এবং SaaS সফটওয়্যার ডেভেলপমেন্ট।",
    benefits:
      "Replaces scattered spreadsheets with dedicated internal software tailored to your exact inventory, order verification, or client-portal workflow.",
    benefitsBn:
      "বিভিন্ন শিটের বদলে আপনার ব্যবসার ইনভেন্টরি, অর্ডার বা ক্লায়েন্ট ম্যানেজমেন্টের জন্য একটি কেন্দ্রীভূত সফটওয়্যার তৈরি করে।",
    image: "/images/services/web-app.webp",
    iconKey: "web-app",
    features: [
      "Next.js, React & TypeScript full-stack apps",
      "Admin panels, ERP & order dashboards",
      "Role-based client portals & authentication",
      "bKash, Nagad & SSLCommerz API gateways",
      "Courier & third-party REST API integration",
      "Cloud deployment & performance tuning",
    ],
    featuresBn: [
      "Next.js, React ও TypeScript ফুল-স্ট্যাক অ্যাপ",
      "অ্যাডমিন প্যানেল, ERP ও অর্ডার ড্যাশবোর্ড",
      "রোল-ভিত্তিক ক্লায়েন্ট পোর্টাল ও অথেনটিকেশন",
      "বিকাশ, নগদ ও SSLCommerz পেমেন্ট গেটওয়ে",
      "কুরিয়ার ও থার্ড-পার্টি API ইন্টিগ্রেশন",
      "ক্লাউড ডিপ্লয়মেন্ট ও স্পিড অপটিমাইজেশন",
    ],
    methodology: {
      whatIsIt:
        "Bespoke full-stack software engineering for growing brands needing internal growth dashboards, custom storefronts, or SaaS products.",
      whatIsItBn:
        "ব্যবসার অভ্যন্তরীণ ড্যাশবোর্ড, কাস্টম ই-কমার্স সিস্টেম বা SaaS প্রোডাক্টের জন্য পূর্ণাঙ্গ সফটওয়্যার ডেভেলপমেন্ট।",
      whyNeeded:
        "Off-the-shelf plugins hit limits once daily order volume, multi-warehouse operations, or custom pricing workflows scale.",
      whyNeededBn:
        "ব্যবসা বড় হলে সাধারণ প্লাগইন দিয়ে কাস্টম অর্ডার ফ্লো, ইনভেন্টরি বা মাল্টি-ইউজার সিস্টেম সামলানো কঠিন হয়ে পড়ে।",
      howWeExecute:
        "We scope user roles and database schemas, build modular TypeScript APIs and responsive UIs, integrate local gateways, and test end-to-end.",
      howWeExecuteBn:
        "সিস্টেম আর্কিটেকচার ও ডাটাবেস ডিজাইন করে মডুলার TypeScript ও পেমেন্ট/কুরিয়ার API যুক্ত করে টেস্টিংসহ ডিপ্লয় করা হয়।",
      tools: "Next.js, React, TypeScript, Node.js, PostgreSQL / Cloud Databases, Tailwind CSS, Payment & Courier APIs",
      toolsBn: "Next.js, React, TypeScript, Node.js, ক্লাউড ডাটাবেস ও Tailwind CSS",
      optimizationProcess:
        "Iterative release cycles with query optimization, Core Web Vitals monitoring, and security & backup hardening.",
      optimizationProcessBn:
        "কোয়েরি স্পিড অপটিমাইজেশন, নিরাপত্তা যাচাই ও ফিচার আপগ্রেড।",
      kpis: "API Response Latency, Application Uptime, Task Completion Speed, Lighthouse Performance",
      kpisBn: "API স্পিড, আপটাইম, কাজের গতি ও পারফরম্যান্স স্কোর",
      expectedImpact:
        "Scalable proprietary digital infrastructure without recurring multi-plugin bloat or operational bottlenecks.",
      expectedImpactBn:
        "অতিরিক্ত প্লাগইন নির্ভরতা ছাড়াই দ্রুত ও নিরাপদ নিজস্ব টেকনোলজি প্ল্যাটফর্ম।",
    },
  },
]
