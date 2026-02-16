"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Copy, Check, QrCode, Code, Link as LinkIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useT } from "@/lib/i18n/context";

interface ShareDialogProps {
  formId: string;
  isOpen: boolean;
  onClose: () => void;
}

export function ShareDialog({ formId, isOpen, onClose }: ShareDialogProps) {
  const { t } = useT();
  const [copied, setCopied] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"link" | "qr" | "embed">("link");

  if (!isOpen) return null;

  const formUrl = typeof window !== "undefined"
    ? `${window.location.origin}/f/${formId}`
    : `/f/${formId}`;

  const embedCode = `<iframe src="${formUrl}" width="100%" height="600" frameborder="0" style="border: none; border-radius: 12px;"></iframe>`;

  function copyToClipboard(text: string, type: string) {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-slate-900">{t("shareDialog.title")}</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-slate-100 rounded-lg p-1 mb-6">
          {[
            { id: "link" as const, label: t("shareDialog.link"), icon: LinkIcon },
            { id: "qr" as const, label: t("shareDialog.qrCode"), icon: QrCode },
            { id: "embed" as const, label: t("shareDialog.embed"), icon: Code },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === id
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Link Tab */}
        {activeTab === "link" && (
          <div className="space-y-4">
            <p className="text-sm text-slate-500">
              {t("shareDialog.linkDesc")}
            </p>
            <div className="flex gap-2">
              <Input
                value={formUrl}
                readOnly
                className="bg-slate-50 font-mono text-sm"
              />
              <Button
                onClick={() => copyToClipboard(formUrl, "link")}
                variant={copied === "link" ? "default" : "outline"}
                className="shrink-0"
              >
                {copied === "link" ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        )}

        {/* QR Code Tab */}
        {activeTab === "qr" && (
          <div className="flex flex-col items-center space-y-4">
            <p className="text-sm text-slate-500 text-center">
              {t("shareDialog.qrDesc")}
            </p>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-inner">
              <QRCodeSVG
                value={formUrl}
                size={200}
                level="H"
                includeMargin
                bgColor="#ffffff"
                fgColor="#1e293b"
              />
            </div>
            <p className="text-xs text-slate-400 font-mono break-all">{formUrl}</p>
          </div>
        )}

        {/* Embed Tab */}
        {activeTab === "embed" && (
          <div className="space-y-4">
            <p className="text-sm text-slate-500">
              {t("shareDialog.embedDesc")}
            </p>
            <div className="relative">
              <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl text-xs overflow-x-auto leading-relaxed">
                <code>{embedCode}</code>
              </pre>
              <Button
                size="sm"
                onClick={() => copyToClipboard(embedCode, "embed")}
                className="absolute top-2 right-2"
                variant={copied === "embed" ? "default" : "secondary"}
              >
                {copied === "embed" ? (
                  <><Check className="h-3 w-3 mr-1" /> {t("shareDialog.copied")}</>
                ) : (
                  <><Copy className="h-3 w-3 mr-1" /> {t("shareDialog.copy")}</>
                )}
              </Button>
            </div>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-emerald-600">
          <div className="h-2 w-2 rounded-full bg-emerald-500" />
          {t("shareDialog.e2eNotice")}
        </div>
      </div>
    </div>
  );
}
