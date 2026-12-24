"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Calculator, ArrowRight, RotateCcw, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"

interface CalcInputs {
  sellingPrice: string
  productCogs: string
  totalOrders: string
  deliveryRate: string
  courierFee: string
  returnFee: string
  adSpend: string
}

const DEFAULT_INPUTS: CalcInputs = {
  sellingPrice: "1450",
  productCogs: "620",
  totalOrders: "300",
  deliveryRate: "84",
  courierFee: "110",
  returnFee: "60",
  adSpend: "65000",
}

function toSafeNum(val: string, min = 0, max = Number.MAX_SAFE_INTEGER): number {
  const parsed = Number.parseFloat(val)
  if (!Number.isFinite(parsed)) return min
  return Math.min(Math.max(parsed, min), max)
}

export function EcommerceProfitCalculator() {
  const { language } = useLanguage()
  const isEnglish = language === "en"
  const [inputs, setInputs] = useState<CalcInputs>(DEFAULT_INPUTS)

  const updateField = (key: keyof CalcInputs, value: string) => {
    setInputs((prev) => ({ ...prev, [key]: value }))
  }

  const metrics = useMemo(() => {
    const price = toSafeNum(inputs.sellingPrice, 0)
    const cogs = toSafeNum(inputs.productCogs, 0)
    const orders = Math.round(toSafeNum(inputs.totalOrders, 0))
    const deliveryPct = toSafeNum(inputs.deliveryRate, 0, 100)
    const courier = toSafeNum(inputs.courierFee, 0)
    const rtoFee = toSafeNum(inputs.returnFee, 0)
    const adSpend = toSafeNum(inputs.adSpend, 0)

    const deliveredOrders = Math.round(orders * (deliveryPct / 100))
    const returnedOrders = Math.max(0, orders - deliveredOrders)

    const grossRevenue = deliveredOrders * price
    const totalProductCost = deliveredOrders * cogs
    const forwardShippingCost = orders * courier
    const rtoReturnCost = returnedOrders * rtoFee
    const totalLogisticsCost = forwardShippingCost + rtoReturnCost
    const totalCosts = totalProductCost + totalLogisticsCost + adSpend
    const netProfit = grossRevenue - totalCosts

    const netMarginPct = grossRevenue > 0 ? (netProfit / grossRevenue) * 100 : 0
    const actualRoas = adSpend > 0 ? grossRevenue / adSpend : 0
    const realCpa = deliveredOrders > 0 ? adSpend / deliveredOrders : 0

    // Break-even ROAS based on delivered unit economics (accounting for courier/RTO ratio)
    const contributionBeforeAds = grossRevenue - totalProductCost - totalLogisticsCost
    const breakEvenRoas =
      contributionBeforeAds > 0 && grossRevenue > 0
        ? grossRevenue / contributionBeforeAds
        : 0

    return {
      deliveredOrders,
      returnedOrders,
      grossRevenue,
      totalProductCost,
      totalLogisticsCost,
      rtoReturnCost,
      adSpend,
      netProfit,
      netMarginPct,
      actualRoas,
      breakEvenRoas,
      realCpa,
      isProfitable: netProfit >= 0,
    }
  }, [inputs])

  const formatBDT = (amount: number) => {
    const rounded = Math.round(amount)
    const prefix = rounded < 0 ? "-৳" : "৳"
    return `${prefix}${Math.abs(rounded).toLocaleString("en-US")}`
  }

  return (
    <Card className="mt-10 rounded-2xl sm:rounded-3xl border border-border/80 bg-card/90 backdrop-blur-sm shadow-sm overflow-hidden">
      <CardHeader className="p-5 sm:p-8 pb-4 border-b border-border/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wide">
            <Calculator className="h-4 w-4 shrink-0" />
            <span>
              {isEnglish
                ? "Interactive E-Commerce Profit & COD Unit-Economics Calculator"
                : "ইন্টারঅ্যাক্টিভ ই-কমার্স প্রফিট ও COD ক্যালকুলেটর"}
            </span>
          </div>
          <CardTitle className="text-xl sm:text-2xl font-bold text-foreground">
            {isEnglish
              ? "Calculate Real Net Profit After Ad Spend, COGS & Courier RTO"
              : "অ্যাড স্পেন্ড, পণ্যের খরচ ও কুরিয়ার রিটার্নের পর আসল নেট প্রফিট হিসাব করুন"}
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm text-muted-foreground">
            {isEnglish
              ? "Enter your store numbers in BDT to evaluate delivery success rate impact, break-even ROAS, and real CPA per delivered order."
              : "টাকায় (BDT) আপনার স্টোরের তথ্য দিয়ে ডেলিভারি রেট, ব্রেক-ইভেন ROAS এবং প্রতিটি ডেলিভারড অর্ডারের আসল CPA যাচাই করুন।"}
          </CardDescription>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setInputs(DEFAULT_INPUTS)}
          className="self-start sm:self-center shrink-0 rounded-xl whitespace-nowrap"
        >
          <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
          <span>{isEnglish ? "Reset Sample" : "রিসেট করুন"}</span>
        </Button>
      </CardHeader>

      <CardContent className="p-5 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Inputs Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="calc-price" className="text-xs sm:text-sm font-medium">
                {isEnglish ? "Selling Price per Order (৳)" : "বিক্রয় মূল্য / অর্ডার (৳)"}
              </Label>
              <Input
                id="calc-price"
                type="number"
                min={0}
                value={inputs.sellingPrice}
                onChange={(e) => updateField("sellingPrice", e.target.value)}
                className="tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="calc-cogs" className="text-xs sm:text-sm font-medium">
                {isEnglish ? "Product Cost + Packaging (৳)" : "পণ্যের খরচ ও প্যাকেজিং (৳)"}
              </Label>
              <Input
                id="calc-cogs"
                type="number"
                min={0}
                value={inputs.productCogs}
                onChange={(e) => updateField("productCogs", e.target.value)}
                className="tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="calc-orders" className="text-xs sm:text-sm font-medium">
                {isEnglish ? "Total Dispatched Orders" : "মোট ডিসপ্যাচ অর্ডার সংখ্যা"}
              </Label>
              <Input
                id="calc-orders"
                type="number"
                min={0}
                value={inputs.totalOrders}
                onChange={(e) => updateField("totalOrders", e.target.value)}
                className="tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="calc-delivery" className="text-xs sm:text-sm font-medium">
                {isEnglish ? "Courier Delivery Success Rate (%)" : "কুরিয়ার ডেলিভারি সফলতার হার (%)"}
              </Label>
              <Input
                id="calc-delivery"
                type="number"
                min={0}
                max={100}
                value={inputs.deliveryRate}
                onChange={(e) => updateField("deliveryRate", e.target.value)}
                className="tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="calc-courier" className="text-xs sm:text-sm font-medium">
                {isEnglish ? "Forward Courier Charge / Order (৳)" : "ডেলিভারি চার্জ / অর্ডার (৳)"}
              </Label>
              <Input
                id="calc-courier"
                type="number"
                min={0}
                value={inputs.courierFee}
                onChange={(e) => updateField("courierFee", e.target.value)}
                className="tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="calc-rto" className="text-xs sm:text-sm font-medium">
                {isEnglish ? "Return / RTO Penalty Fee (৳)" : "রিটার্ন (RTO) চার্জ / অর্ডার (৳)"}
              </Label>
              <Input
                id="calc-rto"
                type="number"
                min={0}
                value={inputs.returnFee}
                onChange={(e) => updateField("returnFee", e.target.value)}
                className="tabular-nums"
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <Label htmlFor="calc-adspend" className="text-xs sm:text-sm font-medium">
                {isEnglish ? "Total Ad Spend (Meta + Google + TikTok in ৳)" : "মোট বিজ্ঞাপন খরচ (মেটা + গুগল + টিকটক ৳)"}
              </Label>
              <Input
                id="calc-adspend"
                type="number"
                min={0}
                value={inputs.adSpend}
                onChange={(e) => updateField("adSpend", e.target.value)}
                className="tabular-nums"
              />
            </div>
          </div>

          {/* Live Results Panel */}
          <div className="lg:col-span-5 rounded-2xl border border-border/70 bg-secondary/40 p-5 sm:p-6 space-y-5">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-border/60">
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  {isEnglish ? "Estimated Net Profit" : "সম্ভাব্য নিট মুনাফা (Net Profit)"}
                </p>
                <p
                  className={`mt-1 text-2xl sm:text-3xl font-extrabold tabular-nums tracking-tight ${
                    metrics.isProfitable
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {formatBDT(metrics.netProfit)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-muted-foreground">
                  {isEnglish ? "Net Margin" : "নেট মার্জিন"}
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-base sm:text-lg font-bold tabular-nums text-foreground">
                  {metrics.isProfitable ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-rose-500 shrink-0" />
                  )}
                  <span>{metrics.netMarginPct.toFixed(1)}%</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs sm:text-sm">
              <div>
                <p className="text-muted-foreground">{isEnglish ? "Delivered Orders" : "ডেলিভারড অর্ডার"}</p>
                <p className="font-bold tabular-nums text-foreground">{metrics.deliveredOrders.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-muted-foreground">{isEnglish ? "Returned (RTO)" : "রিটার্ন (RTO) অর্ডার"}</p>
                <p className="font-bold tabular-nums text-amber-600 dark:text-amber-400">
                  {metrics.returnedOrders.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">{isEnglish ? "Collected Revenue" : "মোট সংগৃহীত আয়"}</p>
                <p className="font-bold tabular-nums text-foreground">{formatBDT(metrics.grossRevenue)}</p>
              </div>
              <div>
                <p className="text-muted-foreground">{isEnglish ? "Courier & RTO Cost" : "কুরিয়ার ও রিটার্ন খরচ"}</p>
                <p className="font-bold tabular-nums text-foreground">{formatBDT(metrics.totalLogisticsCost)}</p>
              </div>
              <div>
                <p className="text-muted-foreground">{isEnglish ? "Delivered CPA" : "প্রকৃত CPA (ডেলিভারড)"}</p>
                <p className="font-bold tabular-nums text-foreground">{formatBDT(metrics.realCpa)}</p>
              </div>
              <div>
                <p className="text-muted-foreground">{isEnglish ? "Actual vs Break-even ROAS" : "ROAS বনাম ব্রেক-ইভেন"}</p>
                <p className="font-bold tabular-nums text-foreground">
                  {metrics.actualRoas.toFixed(2)}x{" "}
                  <span className="text-muted-foreground font-normal">
                    / {metrics.breakEvenRoas > 0 ? `${metrics.breakEvenRoas.toFixed(2)}x` : "N/A"}
                  </span>
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-border/60 flex flex-col gap-3">
              <p className="text-[11px] sm:text-xs text-muted-foreground leading-relaxed">
                {isEnglish
                  ? "Scenario simulator for planning unit economics. Want us to audit your actual ad spend, RTO losses, and scale profitable orders?"
                  : "এটি একটি আনুমানিক হিসাব সিমুলেটর। আপনার স্টোরের প্রকৃত অ্যাড স্পেন্ড, রিটার্ন খরচ ও মুনাফা অডিট করতে যোগাযোগ করুন।"}
              </p>
              <Button asChild className="w-full gradient-primary text-primary-foreground">
                <Link href="/contact">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  <span>{isEnglish ? "Request Free Unit-Economics Audit" : "ফ্রি প্রফিট ও গ্রোথ অডিট নিন"}</span>
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
