"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  TrendingUp,
  TrendingDown,
  FileText,
  BarChart3,
  Activity,
  Shield,
  ArrowRight,
  Loader2,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/context";

interface AnalyticsData {
  totalForms: number;
  publishedForms: number;
  totalResponses: number;
  recentCount: number;
  growthRate: number;
  responseTrend: { date: string; count: number }[];
  topForms: { id: string; title: string; responses: number; published: boolean }[];
}

export default function AnalyticsPage() {
  const { t, locale } = useT();
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const res = await fetch("/api/analytics");
        if (res.ok) {
          setData(await res.json());
        }
      } catch (err) {
        console.error("Failed to load analytics:", err);
      } finally {
        setLoading(false);
      }
    }
    loadAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-500">{t("analyticsPage.failedLoad")}</p>
      </div>
    );
  }

  const dateLocale = locale === "ko" ? "ko" : locale === "zh" ? "zh" : "en";
  const trendData = data.responseTrend.map((item) => ({
    ...item,
    date: new Date(item.date).toLocaleDateString(dateLocale, { month: "short", day: "numeric" }),
  }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">{t("analyticsPage.title")}</h1>
        <p className="text-slate-500 mt-1">
          {t("analyticsPage.desc")}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-slate-200/80">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{t("analyticsPage.totalForms")}</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{data.totalForms}</p>
              </div>
              <div className="rounded-xl bg-blue-50 p-3">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              {data.publishedForms} {t("analyticsPage.publishedCount")}
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200/80">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{t("analyticsPage.totalResponses")}</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{data.totalResponses}</p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3">
                <BarChart3 className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              {t("analyticsPage.allEncrypted")}
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200/80">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{t("analyticsPage.last7Days")}</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{data.recentCount}</p>
              </div>
              <div className="rounded-xl bg-violet-50 p-3">
                <Activity className="h-6 w-6 text-violet-600" />
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1">
              {data.growthRate >= 0 ? (
                <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 text-red-500" />
              )}
              <span className={`text-xs font-medium ${data.growthRate >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                {data.growthRate >= 0 ? "+" : ""}{data.growthRate}%
              </span>
              <span className="text-xs text-slate-400">{t("analyticsPage.vsLastWeek")}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/80">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{t("analyticsPage.encryptionLabel")}</p>
                <p className="text-3xl font-bold text-emerald-600 mt-1">100%</p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3">
                <Shield className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              {t("analyticsPage.zeroKnowledge")}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Response Trend Chart */}
        <Card className="lg:col-span-2 border-slate-200/80">
          <CardHeader>
            <CardTitle className="text-base font-semibold">{t("analyticsPage.responseTrend")}</CardTitle>
          </CardHeader>
          <CardContent>
            {trendData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 12, fill: "#94a3b8" }}
                    tickLine={false}
                    axisLine={{ stroke: "#e2e8f0" }}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "#94a3b8" }}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
                      fontSize: "13px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="count"
                    stroke="#3b82f6"
                    strokeWidth={2.5}
                    fill="url(#colorCount)"
                    name="Responses"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[300px] text-slate-400">
                {t("analyticsPage.noData")}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Top Forms */}
        <Card className="border-slate-200/80">
          <CardHeader>
            <CardTitle className="text-base font-semibold">{t("analyticsPage.topForms")}</CardTitle>
          </CardHeader>
          <CardContent>
            {data.topForms.length > 0 ? (
              <div className="space-y-4">
                {data.topForms.map((form, index) => (
                  <Link
                    key={form.id}
                    href={`/dashboard/forms/${form.id}/responses`}
                    className="flex items-center gap-3 group"
                  >
                    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-slate-100 text-xs font-bold text-slate-500">
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-700 truncate group-hover:text-blue-600 transition-colors">
                        {form.title}
                      </p>
                      <p className="text-xs text-slate-400">
                        {form.responses} {t("dashboard.responses").toLowerCase()}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-48 text-center">
                <FileText className="h-8 w-8 text-slate-200 mb-3" />
                <p className="text-sm text-slate-400">{t("analyticsPage.noFormsYet")}</p>
                <Link href="/dashboard">
                  <Button variant="link" size="sm" className="mt-2">
                    {t("analyticsPage.createFirst")}
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Encryption Notice */}
      <Card className="border-emerald-200/80 bg-gradient-to-r from-emerald-50/50 to-transparent">
        <CardContent className="pt-6 flex flex-col sm:flex-row items-start gap-4">
          <div className="rounded-xl bg-emerald-100 p-3 shrink-0">
            <Shield className="h-6 w-6 text-emerald-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{t("analyticsPage.metadataTitle")}</h3>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              {t("analyticsPage.metadataDesc")}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
