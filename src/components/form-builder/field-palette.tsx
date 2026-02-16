"use client";

import {
  Type,
  Mail,
  AlignLeft,
  List,
  CheckSquare,
  Hash,
  Calendar,
  Paperclip,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/context";
import type { FieldType } from "@/lib/types";

interface FieldPaletteProps {
  onAddField: (type: FieldType) => void;
}

export function FieldPalette({ onAddField }: FieldPaletteProps) {
  const { t } = useT();

  const FIELD_TYPES: { type: FieldType; label: string; icon: React.ReactNode }[] = [
    { type: "text", label: t("fields.text"), icon: <Type className="h-4 w-4" /> },
    { type: "email", label: t("fields.email"), icon: <Mail className="h-4 w-4" /> },
    { type: "textarea", label: t("fields.longText"), icon: <AlignLeft className="h-4 w-4" /> },
    { type: "number", label: t("fields.number"), icon: <Hash className="h-4 w-4" /> },
    { type: "select", label: t("fields.dropdown"), icon: <List className="h-4 w-4" /> },
    { type: "checkbox", label: t("fields.checkbox"), icon: <CheckSquare className="h-4 w-4" /> },
    { type: "date", label: t("fields.date"), icon: <Calendar className="h-4 w-4" /> },
    { type: "file", label: t("fields.fileUpload"), icon: <Paperclip className="h-4 w-4" /> },
  ];

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">
        {t("fields.addField")}
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {FIELD_TYPES.map(({ type, label, icon }) => (
          <Button
            key={type}
            variant="outline"
            size="sm"
            className="justify-start gap-2 h-auto py-2.5"
            onClick={() => onAddField(type)}
          >
            {icon}
            <span className="text-xs">{label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
