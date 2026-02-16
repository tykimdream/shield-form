"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Shield, Lock, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { encryptResponse } from "@/lib/crypto/e2e-encrypt";
import { useT } from "@/lib/i18n/context";
import { LanguageSelector } from "@/components/ui/language-selector";
import type { FormField } from "@/lib/types";

export default function PublicFormPage() {
  const params = useParams();
  const formId = params.formId as string;
  const { t } = useT();

  const [form, setForm] = useState<{
    title: string;
    description?: string;
    fields: FormField[];
    publicKey: string;
    published: boolean;
  } | null>(null);
  const [values, setValues] = useState<Record<string, string | boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadForm() {
      try {
        const res = await fetch(`/api/forms/${formId}`);
        if (!res.ok) {
          setError(t("publicForm.formNotFound"));
          return;
        }
        const data = await res.json();
        if (!data.published) {
          setError(t("publicForm.notAccepting"));
          return;
        }
        setForm({
          ...data,
          fields: JSON.parse(data.fields || "[]"),
        });
      } catch {
        setError(t("publicForm.loadFailed"));
      } finally {
        setLoading(false);
      }
    }
    loadForm();
  }, [formId, t]);

  function updateValue(fieldId: string, value: string | boolean) {
    setValues((prev) => ({ ...prev, [fieldId]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;

    for (const field of form.fields) {
      if (field.required && !values[field.id]) {
        setError(`"${field.label}" ${t("publicForm.isRequired")}`);
        return;
      }
    }

    setSubmitting(true);
    setError("");

    try {
      const responseData: Record<string, unknown> = {};
      for (const field of form.fields) {
        responseData[field.label || field.id] = values[field.id] || "";
      }

      const encrypted = await encryptResponse(responseData, form.publicKey);

      const res = await fetch(`/api/forms/${formId}/responses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(encrypted),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || t("publicForm.failedSubmit"));
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("publicForm.failedSubmit"));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error && !form) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-6">
            <p className="text-slate-600">{error}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-8 pb-8">
            <CheckCircle className="h-16 w-16 text-emerald-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              {t("publicForm.submitted")}
            </h2>
            <p className="text-slate-500">
              {t("publicForm.submittedDesc")}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!form) return null;

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Top bar with language selector */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm text-emerald-600">
            <Lock className="h-4 w-4" />
            <span>{t("publicForm.e2eBadge")}</span>
          </div>
          <LanguageSelector />
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{form.title}</CardTitle>
            {form.description && (
              <CardDescription className="text-base">
                {form.description}
              </CardDescription>
            )}
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {form.fields.map((field) => (
                <div key={field.id} className="space-y-2">
                  <Label htmlFor={field.id}>
                    {field.label || t("publicForm.untitledField")}
                    {field.required && (
                      <span className="text-red-500 ml-1">*</span>
                    )}
                  </Label>

                  {field.type === "text" && (
                    <Input
                      id={field.id}
                      placeholder={field.placeholder}
                      value={(values[field.id] as string) || ""}
                      onChange={(e) => updateValue(field.id, e.target.value)}
                      required={field.required}
                    />
                  )}

                  {field.type === "email" && (
                    <Input
                      id={field.id}
                      type="email"
                      placeholder={field.placeholder || "email@example.com"}
                      value={(values[field.id] as string) || ""}
                      onChange={(e) => updateValue(field.id, e.target.value)}
                      required={field.required}
                    />
                  )}

                  {field.type === "number" && (
                    <Input
                      id={field.id}
                      type="number"
                      placeholder={field.placeholder}
                      value={(values[field.id] as string) || ""}
                      onChange={(e) => updateValue(field.id, e.target.value)}
                      required={field.required}
                    />
                  )}

                  {field.type === "date" && (
                    <Input
                      id={field.id}
                      type="date"
                      value={(values[field.id] as string) || ""}
                      onChange={(e) => updateValue(field.id, e.target.value)}
                      required={field.required}
                    />
                  )}

                  {field.type === "textarea" && (
                    <Textarea
                      id={field.id}
                      placeholder={field.placeholder}
                      value={(values[field.id] as string) || ""}
                      onChange={(e) => updateValue(field.id, e.target.value)}
                      required={field.required}
                      rows={4}
                    />
                  )}

                  {field.type === "select" && (
                    <select
                      id={field.id}
                      className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      value={(values[field.id] as string) || ""}
                      onChange={(e) => updateValue(field.id, e.target.value)}
                      required={field.required}
                    >
                      <option value="">{t("publicForm.selectOption")}</option>
                      {(field.options || []).map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  )}

                  {field.type === "checkbox" && (
                    <div className="flex items-center gap-2">
                      <input
                        id={field.id}
                        type="checkbox"
                        checked={!!values[field.id]}
                        onChange={(e) => updateValue(field.id, e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <label htmlFor={field.id} className="text-sm text-slate-600">
                        {field.placeholder || "Yes"}
                      </label>
                    </div>
                  )}

                  {field.type === "file" && (
                    <Input
                      id={field.id}
                      type="file"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) updateValue(field.id, file.name);
                      }}
                      required={field.required}
                    />
                  )}
                </div>
              ))}

              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <Lock className="h-4 w-4 animate-pulse" />
                    {t("publicForm.encrypting")}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    {t("publicForm.submitSecurely")}
                  </span>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-slate-400 mt-6">
          {t("publicForm.poweredBy")}
        </p>
      </div>
    </div>
  );
}
