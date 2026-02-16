"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Mail,
  Star,
  ClipboardList,
  HeartPulse,
  Briefcase,
  Calendar,
  Loader2,
  Shield,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formTemplates } from "@/lib/templates";

const iconMap: Record<string, React.ReactNode> = {
  mail: <Mail className="h-6 w-6" />,
  star: <Star className="h-6 w-6" />,
  clipboard: <ClipboardList className="h-6 w-6" />,
  "heart-pulse": <HeartPulse className="h-6 w-6" />,
  briefcase: <Briefcase className="h-6 w-6" />,
  calendar: <Calendar className="h-6 w-6" />,
};

const categoryColors: Record<string, string> = {
  General: "bg-blue-50 text-blue-700",
  Business: "bg-amber-50 text-amber-700",
  HR: "bg-violet-50 text-violet-700",
  Healthcare: "bg-rose-50 text-rose-700",
  Events: "bg-emerald-50 text-emerald-700",
};

export default function TemplatesPage() {
  const router = useRouter();
  const [creating, setCreating] = useState<string | null>(null);

  async function applyTemplate(templateId: string) {
    const template = formTemplates.find((t) => t.id === templateId);
    if (!template) return;

    setCreating(templateId);
    try {
      // Create the form
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: template.name,
          description: template.description,
        }),
      });

      if (!res.ok) throw new Error("Failed to create form");
      const form = await res.json();

      // Set the template fields
      await fetch(`/api/forms/${form.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: template.fields,
        }),
      });

      router.push(`/builder/${form.id}`);
    } catch (err) {
      console.error("Failed to create from template:", err);
    } finally {
      setCreating(null);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Templates</h1>
        <p className="text-slate-500 mt-1">
          Start with a pre-built template. All responses are E2E encrypted.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {formTemplates.map((template) => (
          <Card
            key={template.id}
            className="group border-slate-200/80 hover:border-slate-300 hover:shadow-lg transition-all duration-300"
          >
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div className="rounded-xl bg-slate-100 p-3 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  {iconMap[template.icon]}
                </div>
                <Badge className={categoryColors[template.category] || "bg-slate-50 text-slate-700"} variant="secondary">
                  {template.category}
                </Badge>
              </div>

              <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                {template.name}
              </h3>
              <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                {template.description}
              </p>

              <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100">
                <span className="text-xs text-slate-400">
                  {template.fields.length} fields
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                  onClick={() => applyTemplate(template.id)}
                  disabled={creating === template.id}
                >
                  {creating === template.id ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-1" />
                  ) : (
                    <ArrowRight className="h-4 w-4 mr-1" />
                  )}
                  Use Template
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-emerald-200/80 bg-gradient-to-r from-emerald-50/30 to-transparent">
        <CardContent className="pt-6 flex items-center gap-3">
          <Shield className="h-5 w-5 text-emerald-600 shrink-0" />
          <p className="text-sm text-slate-600">
            All templates include full E2E encryption. Response data is encrypted in the respondent&apos;s browser before submission.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
