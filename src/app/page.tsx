"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield,
  Lock,
  EyeOff,
  Zap,
  Globe,
  FileText,
  BarChart3,
  Download,
  CheckCircle,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  X,
  QrCode,
  Code,
  PieChart,
  Users,
  Activity,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/context";
import { LanguageSelector } from "@/components/ui/language-selector";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } },
};

export default function LandingPage() {
  const { t } = useT();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-100/80 bg-white/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-600/20 rounded-lg blur-sm group-hover:blur-md transition-all" />
              <Shield className="h-8 w-8 text-blue-600 relative" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              VaultForm
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#how-it-works" className="hover:text-slate-900 transition-colors">{t("nav.howItWorks")}</a>
            <a href="#features" className="hover:text-slate-900 transition-colors">{t("nav.features")}</a>
            <a href="#comparison" className="hover:text-slate-900 transition-colors">{t("nav.compare")}</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">{t("nav.pricing")}</a>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSelector />
            <Link href="/login" className="hidden sm:block">
              <Button variant="ghost" className="text-slate-600">{t("nav.signIn")}</Button>
            </Link>
            <Link href="/signup" className="hidden sm:block">
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/25">
                {t("nav.getStarted")}
              </Button>
            </Link>
            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="md:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile nav menu */}
        {mobileNavOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-3">
            <a href="#how-it-works" onClick={() => setMobileNavOpen(false)} className="block text-sm font-medium text-slate-600 hover:text-slate-900 py-2">{t("nav.howItWorks")}</a>
            <a href="#features" onClick={() => setMobileNavOpen(false)} className="block text-sm font-medium text-slate-600 hover:text-slate-900 py-2">{t("nav.features")}</a>
            <a href="#comparison" onClick={() => setMobileNavOpen(false)} className="block text-sm font-medium text-slate-600 hover:text-slate-900 py-2">{t("nav.compare")}</a>
            <a href="#pricing" onClick={() => setMobileNavOpen(false)} className="block text-sm font-medium text-slate-600 hover:text-slate-900 py-2">{t("nav.pricing")}</a>
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <Link href="/login">
                <Button variant="ghost" className="w-full text-slate-600">{t("nav.signIn")}</Button>
              </Link>
              <Link href="/signup">
                <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600">{t("nav.getStarted")}</Button>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-blue-100 via-indigo-50 to-transparent rounded-full opacity-60 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-50 via-cyan-50 to-transparent rounded-full opacity-50 blur-3xl" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjAuNSIgZmlsbD0icmdiYSgxNDgsIDE2MywgMTg0LCAwLjEpIi8+PC9zdmc+')] opacity-40" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-24 sm:pb-32 relative">
          <motion.div className="text-center" {...staggerContainer} initial="initial" animate="animate">
            <motion.div {...fadeInUp} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100/50 px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium text-blue-700 mb-8">
              <Sparkles className="h-4 w-4" />
              {t("hero.badge")}
            </motion.div>

            <motion.h1
              {...fadeInUp}
              className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.1] max-w-5xl mx-auto tracking-tight"
            >
              <span className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-600 bg-clip-text text-transparent">
                {t("hero.title1")}
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                {t("hero.title2")}
              </span>
            </motion.h1>

            <motion.p
              {...fadeInUp}
              className="mt-6 sm:mt-8 text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed px-2"
            >
              {t("hero.desc")}
              <span className="text-slate-900 font-medium">{t("hero.descHighlight")}</span>
            </motion.p>

            <motion.div {...fadeInUp} className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="text-base px-8 h-13 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-xl shadow-blue-500/30 transition-all hover:shadow-2xl hover:shadow-blue-500/40 hover:-translate-y-0.5">
                  {t("hero.startBuilding")}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button variant="outline" size="lg" className="text-base px-8 h-13 border-slate-200 hover:border-slate-300">
                  {t("hero.seeHow")}
                </Button>
              </Link>
            </motion.div>

            <motion.p {...fadeInUp} className="mt-5 text-sm text-slate-400 px-2">
              {t("hero.noCreditCard")}
            </motion.p>
          </motion.div>

          {/* Encryption Flow Diagram */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 sm:mt-20 max-w-4xl mx-auto"
          >
            <div className="relative rounded-2xl border border-slate-200/70 bg-gradient-to-b from-white to-slate-50/50 shadow-2xl shadow-slate-200/50 p-6 sm:p-8 md:p-12">
              <div className="grid md:grid-cols-3 gap-6 items-center">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/30 mb-4">
                    <Globe className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-slate-900">{t("encryption.browser")}</h4>
                  <p className="text-sm text-slate-500 mt-1">{t("encryption.browserDesc")}</p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 rounded-full px-3 py-1">
                    <Lock className="h-3 w-3" />
                    AES-256-GCM
                  </div>
                </div>

                <div className="hidden md:flex flex-col items-center gap-2">
                  <div className="flex items-center gap-2">
                    <div className="h-px w-12 bg-gradient-to-r from-blue-300 to-emerald-300" />
                    <div className="rounded-full bg-gradient-to-r from-blue-100 to-emerald-100 p-2">
                      <ShieldCheck className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div className="h-px w-12 bg-gradient-to-r from-emerald-300 to-purple-300" />
                  </div>
                  <span className="text-xs font-medium text-slate-400">{t("encryption.transit")}</span>
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-600 to-slate-700 shadow-lg shadow-slate-500/30 mb-4">
                    <EyeOff className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-slate-900">{t("encryption.server")}</h4>
                  <p className="text-sm text-slate-500 mt-1">{t("encryption.serverDesc")}</p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-100 rounded-full px-3 py-1">
                    <Lock className="h-3 w-3" />
                    {t("encryption.zeroKnowledge")}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-slate-400"
          >
            {["AES-256-GCM", "RSA-2048 OAEP", "Web Crypto API", "GDPR Ready", "HIPAA Compatible", "SOC 2 Aligned"].map((badge) => (
              <div key={badge} className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-slate-300" />
                <span>{badge}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 sm:py-28 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 sm:mb-20">
            <span className="text-sm font-semibold text-blue-600 tracking-wider uppercase">{t("howItWorks.label")}</span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              {t("howItWorks.title")}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-500 max-w-xl mx-auto">
              {t("howItWorks.desc")}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { step: "01", icon: FileText, color: "blue", title: t("howItWorks.step1Title"), desc: t("howItWorks.step1Desc") },
              { step: "02", icon: Lock, color: "emerald", title: t("howItWorks.step2Title"), desc: t("howItWorks.step2Desc") },
              { step: "03", icon: BarChart3, color: "violet", title: t("howItWorks.step3Title"), desc: t("howItWorks.step3Desc") },
            ].map(({ step, icon: Icon, color, title, desc }) => (
              <div key={step} className="relative group">
                <div className={`absolute -inset-px rounded-2xl bg-gradient-to-b from-${color}-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className="relative bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <span className="text-5xl font-black text-slate-100">{step}</span>
                  <div className={`mt-4 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-${color}-50`}>
                    <Icon className={`h-6 w-6 text-${color}-600`} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-slate-900">{title}</h3>
                  <p className="mt-3 text-slate-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 sm:mb-20">
            <span className="text-sm font-semibold text-blue-600 tracking-wider uppercase">{t("features.label")}</span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              {t("features.title")}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: t("features.e2e"), desc: t("features.e2eDesc"), color: "blue" },
              { icon: PieChart, title: t("features.analytics"), desc: t("features.analyticsDesc"), color: "violet" },
              { icon: Zap, title: t("features.formBuilder"), desc: t("features.formBuilderDesc"), color: "amber" },
              { icon: QrCode, title: t("features.qrCode"), desc: t("features.qrCodeDesc"), color: "emerald" },
              { icon: Code, title: t("features.embed"), desc: t("features.embedDesc"), color: "rose" },
              { icon: Download, title: t("features.csvExport"), desc: t("features.csvExportDesc"), color: "cyan" },
              { icon: Users, title: t("features.teamCollab"), desc: t("features.teamCollabDesc"), color: "indigo" },
              { icon: Activity, title: t("features.realtime"), desc: t("features.realtimeDesc"), color: "orange" },
              { icon: Globe, title: t("features.globalCdn"), desc: t("features.globalCdnDesc"), color: "teal" },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div
                key={title}
                className="group relative rounded-2xl border border-slate-100 bg-white p-6 hover:border-slate-200 hover:shadow-lg transition-all duration-300"
              >
                <div className={`inline-flex items-center justify-center w-11 h-11 rounded-xl bg-${color}-50 mb-4`}>
                  <Icon className={`h-5 w-5 text-${color}-600`} />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section id="comparison" className="py-20 sm:py-28 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <span className="text-sm font-semibold text-blue-600 tracking-wider uppercase">{t("comparison.label")}</span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              {t("comparison.title")}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-500">
              {t("comparison.desc")}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white shadow-lg overflow-x-auto">
            <table className="w-full text-sm min-w-[540px]">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left p-4 sm:p-5 text-slate-500 font-medium">{t("comparison.feature")}</th>
                  <th className="p-4 sm:p-5 text-slate-400 font-medium">{t("comparison.googleForms")}</th>
                  <th className="p-4 sm:p-5 text-slate-400 font-medium">{t("comparison.typeform")}</th>
                  <th className="p-4 sm:p-5 font-bold text-blue-600 bg-blue-50/50">
                    <div className="flex items-center justify-center gap-1.5">
                      <Shield className="h-4 w-4" />
                      VaultForm
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: t("comparison.e2eEncryption"), google: false, typeform: false, vault: true },
                  { feature: t("comparison.zeroKnowledge"), google: false, typeform: false, vault: true },
                  { feature: t("comparison.gdprHipaa"), google: t("comparison.partial"), typeform: t("comparison.partial"), vault: true },
                  { feature: t("comparison.serverCantRead"), google: false, typeform: false, vault: true },
                  { feature: t("comparison.analyticsDashboard"), google: t("comparison.basic"), typeform: true, vault: true },
                  { feature: t("comparison.customBranding"), google: false, typeform: true, vault: true },
                  { feature: t("comparison.freeTier"), google: true, typeform: t("comparison.limited"), vault: true },
                  { feature: t("comparison.qrSharing"), google: false, typeform: false, vault: true },
                  { feature: t("comparison.csvExport"), google: true, typeform: true, vault: true },
                  { feature: t("comparison.openPricing"), google: t("comparison.free"), typeform: "$25+/mo", vault: "$0 — $29/mo" },
                ].map(({ feature, google, typeform, vault }) => (
                  <tr key={feature} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="p-3 sm:p-4 pl-4 sm:pl-5 font-medium text-slate-700">{feature}</td>
                    <td className="p-3 sm:p-4 text-center">
                      {typeof google === "boolean" ? (
                        google ? <CheckCircle className="h-5 w-5 text-emerald-500 mx-auto" /> : <X className="h-5 w-5 text-slate-300 mx-auto" />
                      ) : (
                        <span className="text-slate-400">{google}</span>
                      )}
                    </td>
                    <td className="p-3 sm:p-4 text-center">
                      {typeof typeform === "boolean" ? (
                        typeform ? <CheckCircle className="h-5 w-5 text-emerald-500 mx-auto" /> : <X className="h-5 w-5 text-slate-300 mx-auto" />
                      ) : (
                        <span className="text-slate-400">{typeform}</span>
                      )}
                    </td>
                    <td className="p-3 sm:p-4 text-center bg-blue-50/30">
                      {typeof vault === "boolean" ? (
                        vault ? <CheckCircle className="h-5 w-5 text-blue-600 mx-auto" /> : <X className="h-5 w-5 text-slate-300 mx-auto" />
                      ) : (
                        <span className="font-medium text-blue-600">{vault}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 sm:mb-20">
            <span className="text-sm font-semibold text-blue-600 tracking-wider uppercase">{t("pricing.label")}</span>
            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              {t("pricing.title")}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-500">
              {t("pricing.desc")}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-semibold text-slate-900">{t("pricing.free")}</h3>
              <p className="text-sm text-slate-500 mt-1">{t("pricing.freeDesc")}</p>
              <div className="mt-6">
                <span className="text-5xl font-bold text-slate-900">$0</span>
                <span className="text-slate-400 ml-1">{t("pricing.month")}</span>
              </div>
              <ul className="mt-8 space-y-4">
                {(t("pricing.freeItems") as unknown as string[]).map((item: string) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block mt-8">
                <Button variant="outline" className="w-full h-12 text-base">
                  {t("pricing.getStarted")}
                </Button>
              </Link>
            </div>

            {/* Pro */}
            <div className="rounded-2xl border-2 border-blue-600 bg-white p-6 sm:p-8 shadow-xl shadow-blue-500/10 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                  {t("pricing.mostPopular")}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-slate-900">{t("pricing.pro")}</h3>
              <p className="text-sm text-slate-500 mt-1">{t("pricing.proDesc")}</p>
              <div className="mt-6">
                <span className="text-5xl font-bold text-slate-900">$9</span>
                <span className="text-slate-400 ml-1">{t("pricing.month")}</span>
              </div>
              <ul className="mt-8 space-y-4">
                {(t("pricing.proItems") as unknown as string[]).map((item: string) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle className="h-5 w-5 text-blue-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block mt-8">
                <Button className="w-full h-12 text-base bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/25">
                  {t("pricing.startTrial")}
                </Button>
              </Link>
            </div>

            {/* Business */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-semibold text-slate-900">{t("pricing.business")}</h3>
              <p className="text-sm text-slate-500 mt-1">{t("pricing.businessDesc")}</p>
              <div className="mt-6">
                <span className="text-5xl font-bold text-slate-900">$29</span>
                <span className="text-slate-400 ml-1">{t("pricing.month")}</span>
              </div>
              <ul className="mt-8 space-y-4">
                {(t("pricing.businessItems") as unknown as string[]).map((item: string) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block mt-8">
                <Button variant="outline" className="w-full h-12 text-base">
                  {t("pricing.contactSales")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 p-8 sm:p-12 md:p-20 text-center overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjAuNSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] opacity-60" />
            <div className="relative">
              <Shield className="h-12 sm:h-14 w-12 sm:w-14 text-white/90 mx-auto mb-6 sm:mb-8" />
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white tracking-tight">
                {t("cta.title")}
              </h2>
              <p className="mt-4 sm:mt-5 text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
                {t("cta.desc")}
              </p>
              <Link href="/signup" className="inline-block mt-8 sm:mt-10">
                <Button size="lg" className="text-base px-8 sm:px-10 h-12 sm:h-14 bg-white text-blue-700 hover:bg-blue-50 shadow-xl font-semibold">
                  {t("cta.button")}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <Shield className="h-7 w-7 text-blue-600" />
                <span className="text-lg font-bold text-slate-900">VaultForm</span>
              </div>
              <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
                {t("footer.desc")}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2 sm:gap-4 text-xs text-slate-400">
                {["AES-256-GCM", "RSA-2048", "Zero-Knowledge", "GDPR Ready"].map((tag) => (
                  <span key={tag} className="bg-slate-50 rounded px-2 py-1">{tag}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">{t("footer.product")}</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li><a href="#features" className="hover:text-slate-900 transition-colors">{t("nav.features")}</a></li>
                <li><a href="#pricing" className="hover:text-slate-900 transition-colors">{t("nav.pricing")}</a></li>
                <li><a href="#comparison" className="hover:text-slate-900 transition-colors">{t("nav.compare")}</a></li>
                <li><a href="#how-it-works" className="hover:text-slate-900 transition-colors">{t("nav.howItWorks")}</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">{t("footer.contact")}</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li>
                  <a href="mailto:tykimdream@gmail.com" className="hover:text-slate-900 transition-colors">
                    tykimdream@gmail.com
                  </a>
                </li>
                <li><a href="https://github.com/tykimdream/shield-form" className="hover:text-slate-900 transition-colors" target="_blank" rel="noopener noreferrer">GitHub</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-100 text-center text-sm text-slate-400">
            &copy; {new Date().getFullYear()} {t("footer.copyright")}
          </div>
        </div>
      </footer>
    </div>
  );
}
