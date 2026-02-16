"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Eye, Share2, Loader2, PanelLeftOpen, PanelLeftClose } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { FieldPalette } from "@/components/form-builder/field-palette";
import { FormCanvas } from "@/components/form-builder/form-canvas";
import { ShareDialog } from "@/components/form-builder/share-dialog";
import { useT } from "@/lib/i18n/context";
import type { FormField, FieldType } from "@/lib/types";

export default function FormBuilderPage() {
  const router = useRouter();
  const params = useParams();
  const formId = params.formId as string;
  const { t } = useT();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [fields, setFields] = useState<FormField[]>([]);
  const [published, setPublished] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [shareOpen, setShareOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    async function loadForm() {
      try {
        const res = await fetch(`/api/forms/${formId}`);
        if (!res.ok) {
          router.push("/dashboard");
          return;
        }
        const form = await res.json();
        setTitle(form.title);
        setDescription(form.description || "");
        setFields(JSON.parse(form.fields || "[]"));
        setPublished(form.published);
      } catch {
        router.push("/dashboard");
      } finally {
        setLoading(false);
      }
    }
    loadForm();
  }, [formId, router]);

  const saveForm = useCallback(async () => {
    setSaving(true);
    try {
      await fetch(`/api/forms/${formId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, fields }),
      });
      setLastSaved(new Date());
    } catch (err) {
      console.error("Failed to save:", err);
    } finally {
      setSaving(false);
    }
  }, [formId, title, description, fields]);

  function addField(type: FieldType) {
    const newField: FormField = {
      id: crypto.randomUUID(),
      type,
      label: "",
      placeholder: "",
      required: false,
      ...(type === "select" ? { options: [{ label: "", value: "" }] } : {}),
    };
    setFields((prev) => [...prev, newField]);
    setPaletteOpen(false);
  }

  function updateField(id: string, updates: Partial<FormField>) {
    setFields((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...updates } : f))
    );
  }

  function deleteField(id: string) {
    setFields((prev) => prev.filter((f) => f.id !== id));
  }

  function moveField(fromIndex: number, toIndex: number) {
    setFields((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  }

  async function togglePublish() {
    try {
      const res = await fetch(`/api/forms/${formId}/publish`, {
        method: "PATCH",
      });
      const data = await res.json();
      setPublished(data.published);
    } catch (err) {
      console.error("Failed to toggle publish:", err);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b border-slate-200 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-lg font-semibold text-slate-900 leading-tight">
                {t("builder.title")}
              </h1>
              {lastSaved && (
                <p className="text-xs text-slate-400">
                  {t("builder.lastSaved")} {lastSaved.toLocaleTimeString()}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile palette toggle */}
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden"
              onClick={() => setPaletteOpen(!paletteOpen)}
            >
              {paletteOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />}
            </Button>
            <Badge variant={published ? "success" : "secondary"}>
              {published ? t("dashboard.published") : t("dashboard.draft")}
            </Badge>
            <Button variant="outline" size="sm" onClick={togglePublish}>
              {published ? t("builder.unpublish") : t("builder.publish")}
            </Button>
            {published && (
              <>
                <Link href={`/f/${formId}`} target="_blank" className="hidden sm:block">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-1" />
                    <span className="hidden md:inline">{t("builder.preview")}</span>
                  </Button>
                </Link>
                <Button variant="outline" size="sm" onClick={() => setShareOpen(true)} className="hidden sm:flex">
                  <Share2 className="h-4 w-4 mr-1" />
                  <span className="hidden md:inline">{t("builder.share")}</span>
                </Button>
              </>
            )}
            <Button onClick={saveForm} disabled={saving}>
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin mr-1" />
              ) : (
                <Save className="h-4 w-4 mr-1" />
              )}
              <span className="hidden sm:inline">{t("builder.save")}</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel - Field Palette (mobile: overlay, desktop: sidebar) */}
          {paletteOpen && (
            <div className="fixed inset-0 z-20 lg:hidden">
              <div className="absolute inset-0 bg-black/40" onClick={() => setPaletteOpen(false)} />
              <div className="relative z-30 w-72 h-full bg-white border-r border-slate-200 p-4 overflow-y-auto">
                <FieldPalette onAddField={addField} />
              </div>
            </div>
          )}
          <div className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
              <FieldPalette onAddField={addField} />
            </div>
          </div>

          {/* Center - Form Canvas */}
          <div className="lg:col-span-9">
            <div className="space-y-4 mb-6">
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t("builder.formTitle")}
                className="text-xl font-semibold h-12 border-0 border-b rounded-none px-0 focus-visible:ring-0 focus-visible:border-blue-500"
              />
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t("builder.formDesc")}
                className="resize-none border-0 px-0 focus-visible:ring-0 text-slate-600"
                rows={2}
              />
            </div>

            <FormCanvas
              fields={fields}
              onUpdateField={updateField}
              onDeleteField={deleteField}
              onMoveField={moveField}
            />
          </div>
        </div>
      </div>

      <ShareDialog
        formId={formId}
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
      />
    </div>
  );
}
