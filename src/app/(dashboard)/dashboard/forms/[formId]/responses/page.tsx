"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Lock,
  Unlock,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { decryptSingleResponse } from "@/lib/crypto/decrypt-responses";
import { useT } from "@/lib/i18n/context";

interface EncryptedResponseData {
  id: string;
  encryptedData: string;
  iv: string;
  encryptedKey: string;
  createdAt: string;
}

export default function ResponsesPage() {
  const params = useParams();
  const formId = params.formId as string;
  const { t } = useT();

  const [responses, setResponses] = useState<EncryptedResponseData[]>([]);
  const [privateKeyPem, setPrivateKeyPem] = useState("");
  const [decryptedData, setDecryptedData] = useState<
    Record<string, Record<string, unknown>>
  >({});
  const [decrypting, setDecrypting] = useState(false);
  const [allDecrypted, setAllDecrypted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formTitle, setFormTitle] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const [formRes, responsesRes] = await Promise.all([
          fetch(`/api/forms/${formId}`),
          fetch(`/api/forms/${formId}/responses`),
        ]);

        if (formRes.ok) {
          const formData = await formRes.json();
          setFormTitle(formData.title);
        }

        if (responsesRes.ok) {
          const data = await responsesRes.json();
          setResponses(data.responses);
          setPrivateKeyPem(data.privateKey);
        }
      } catch (err) {
        console.error("Failed to load responses:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [formId]);

  async function decryptAll() {
    if (!privateKeyPem || responses.length === 0) return;

    setDecrypting(true);
    try {
      const results: Record<string, Record<string, unknown>> = {};

      for (const response of responses) {
        try {
          const decrypted = await decryptSingleResponse(
            response.encryptedData,
            response.iv,
            response.encryptedKey,
            privateKeyPem
          );
          results[response.id] = decrypted;
        } catch (err) {
          console.error(`Failed to decrypt response ${response.id}:`, err);
          results[response.id] = { _error: "Decryption failed" };
        }
      }

      setDecryptedData(results);
      setAllDecrypted(true);
    } catch (err) {
      console.error("Decryption error:", err);
    } finally {
      setDecrypting(false);
    }
  }

  function exportCSV() {
    if (Object.keys(decryptedData).length === 0) return;

    const allFields = new Set<string>();
    Object.values(decryptedData).forEach((data) => {
      Object.keys(data).forEach((key) => {
        if (key !== "_error") allFields.add(key);
      });
    });

    const headers = ["Submitted At", ...Array.from(allFields)];
    const rows = responses.map((response) => {
      const data = decryptedData[response.id] || {};
      return [
        new Date(response.createdAt).toLocaleString(),
        ...Array.from(allFields).map((field) => {
          const val = data[field];
          return typeof val === "string" ? `"${val.replace(/"/g, '""')}"` : String(val ?? "");
        }),
      ];
    });

    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${formTitle || "responses"}-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{formTitle}</h1>
            <p className="text-sm text-slate-500">
              {responses.length} {responses.length !== 1 ? t("dashboard.responseMany") : t("dashboard.response")}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-end sm:self-auto">
          {!allDecrypted ? (
            <Button onClick={decryptAll} disabled={decrypting || responses.length === 0}>
              {decrypting ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Unlock className="h-4 w-4 mr-2" />
              )}
              {decrypting ? t("responsesPage.decrypting") : t("responsesPage.decryptAll")}
            </Button>
          ) : (
            <Button onClick={exportCSV} variant="outline">
              <Download className="h-4 w-4 mr-2" />
              {t("responsesPage.exportCSV")}
            </Button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-lg bg-blue-50 border border-blue-100 px-4 py-3 text-sm text-blue-700">
        <ShieldCheck className="h-5 w-5 shrink-0" />
        <p>
          {t("responsesPage.encryptionNotice")}
        </p>
      </div>

      {responses.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Lock className="h-10 w-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">{t("responsesPage.noResponses")}</p>
            <p className="text-sm text-slate-400 mt-1">
              {t("responsesPage.noResponsesDesc")}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {responses.map((response, index) => (
            <Card key={response.id}>
              <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <CardTitle className="text-sm font-medium text-slate-500">
                    {t("responsesPage.responseLabel")} #{responses.length - index}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge variant={decryptedData[response.id] ? "success" : "secondary"}>
                      {decryptedData[response.id] ? t("responsesPage.decrypted") : t("responsesPage.encrypted")}
                    </Badge>
                    <span className="text-xs text-slate-400">
                      {new Date(response.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {decryptedData[response.id] ? (
                  <div className="grid gap-2">
                    {Object.entries(decryptedData[response.id]).map(
                      ([key, value]) =>
                        key !== "_error" && (
                          <div key={key} className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                            <span className="text-sm font-medium text-slate-600 sm:min-w-[120px]">
                              {key}:
                            </span>
                            <span className="text-sm text-slate-900">
                              {String(value)}
                            </span>
                          </div>
                        )
                    )}
                    {"_error" in decryptedData[response.id] && (
                      <p className="text-sm text-red-500">
                        {String(decryptedData[response.id]._error)}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Lock className="h-4 w-4" />
                    <span className="font-mono text-xs truncate max-w-md">
                      {response.encryptedData.substring(0, 60)}...
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
