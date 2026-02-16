"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  FileText,
  BarChart3,
  ExternalLink,
  Trash2,
  Edit,
  Loader2,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface FormItem {
  id: string;
  title: string;
  description: string | null;
  published: boolean;
  createdAt: string;
  _count: { responses: number };
}

export default function DashboardPage() {
  const router = useRouter();
  const [forms, setForms] = useState<FormItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    loadForms();
  }, []);

  async function loadForms() {
    try {
      const res = await fetch("/api/forms");
      if (res.ok) {
        const data = await res.json();
        setForms(data);
      }
    } catch (err) {
      console.error("Failed to load forms:", err);
    } finally {
      setLoading(false);
    }
  }

  async function createForm() {
    setCreating(true);
    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Untitled Form",
          description: "",
        }),
      });

      if (res.ok) {
        const form = await res.json();
        router.push(`/builder/${form.id}`);
      }
    } catch (err) {
      console.error("Failed to create form:", err);
    } finally {
      setCreating(false);
    }
  }

  async function deleteForm(formId: string) {
    if (!confirm("Are you sure you want to delete this form and all its responses?")) {
      return;
    }

    try {
      await fetch(`/api/forms/${formId}`, { method: "DELETE" });
      setForms((prev) => prev.filter((f) => f.id !== formId));
    } catch (err) {
      console.error("Failed to delete form:", err);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Forms</h1>
          <p className="text-slate-500 mt-1">
            Create and manage your encrypted forms
          </p>
        </div>
        <Button onClick={createForm} disabled={creating}>
          {creating ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <Plus className="h-4 w-4 mr-2" />
          )}
          New Form
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-50 p-2.5">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {forms.length}
                </p>
                <p className="text-sm text-slate-500">Total Forms</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-emerald-50 p-2.5">
                <BarChart3 className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {forms.reduce((sum, f) => sum + f._count.responses, 0)}
                </p>
                <p className="text-sm text-slate-500">Total Responses</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-50 p-2.5">
                <Shield className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {forms.filter((f) => f.published).length}
                </p>
                <p className="text-sm text-slate-500">Published</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Form List */}
      {forms.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <FileText className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-700">
              No forms yet
            </h3>
            <p className="text-sm text-slate-500 mt-1 mb-4">
              Create your first privacy-first form to get started.
            </p>
            <Button onClick={createForm} disabled={creating}>
              <Plus className="h-4 w-4 mr-2" />
              Create your first form
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {forms.map((form) => (
            <Card
              key={form.id}
              className="hover:shadow-md transition-shadow"
            >
              <CardContent className="flex items-center justify-between py-5">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="rounded-lg bg-slate-100 p-2.5">
                    <FileText className="h-5 w-5 text-slate-600" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-slate-900 truncate">
                      {form.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-1">
                      <Badge
                        variant={form.published ? "success" : "secondary"}
                      >
                        {form.published ? "Published" : "Draft"}
                      </Badge>
                      <span className="text-sm text-slate-500">
                        {form._count.responses} response
                        {form._count.responses !== 1 ? "s" : ""}
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(form.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <Link href={`/builder/${form.id}`}>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                  </Link>
                  <Link href={`/dashboard/forms/${form.id}/responses`}>
                    <Button variant="ghost" size="sm">
                      <BarChart3 className="h-4 w-4 mr-1" />
                      Responses
                    </Button>
                  </Link>
                  {form.published && (
                    <Link href={`/f/${form.id}`} target="_blank">
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </Link>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-slate-400 hover:text-red-500"
                    onClick={() => deleteForm(form.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
