"use client";

import { GripVertical, Trash2, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useT } from "@/lib/i18n/context";
import type { FormField } from "@/lib/types";

interface FieldEditorProps {
  field: FormField;
  index: number;
  onUpdate: (id: string, updates: Partial<FormField>) => void;
  onDelete: (id: string) => void;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
  isFirst: boolean;
  isLast: boolean;
}

export function FieldEditor({
  field,
  onUpdate,
  onDelete,
  onMoveUp,
  onMoveDown,
  index,
  isFirst,
  isLast,
}: FieldEditorProps) {
  const { t } = useT();

  const fieldTypeLabels: Record<string, string> = {
    text: t("fields.text"),
    email: t("fields.email"),
    textarea: t("fields.longText"),
    number: t("fields.number"),
    select: t("fields.dropdown"),
    checkbox: t("fields.checkbox"),
    date: t("fields.date"),
    file: t("fields.fileUpload"),
  };

  return (
    <div className="group rounded-lg border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-2 mb-3">
        <div className="flex flex-col gap-0.5">
          <button
            onClick={() => onMoveUp(index)}
            disabled={isFirst}
            className="text-slate-400 hover:text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <GripVertical className="h-3 w-3 rotate-180" />
          </button>
          <button
            onClick={() => onMoveDown(index)}
            disabled={isLast}
            className="text-slate-400 hover:text-slate-600 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <GripVertical className="h-3 w-3" />
          </button>
        </div>

        <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-0.5 rounded">
          {fieldTypeLabels[field.type] || field.type}
        </span>

        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <Switch
              checked={field.required}
              onCheckedChange={(checked) =>
                onUpdate(field.id, { required: checked })
              }
            />
            <span className="text-xs text-slate-500">{t("fields.required")}</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-slate-400 hover:text-red-500"
            onClick={() => onDelete(field.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <Label className="text-xs text-slate-500">{t("fields.label")}</Label>
          <Input
            value={field.label}
            onChange={(e) => onUpdate(field.id, { label: e.target.value })}
            placeholder={t("fields.fieldLabel")}
            className="mt-1"
          />
        </div>

        {field.type !== "checkbox" && (
          <div>
            <Label className="text-xs text-slate-500">{t("fields.placeholder")}</Label>
            <Input
              value={field.placeholder || ""}
              onChange={(e) => onUpdate(field.id, { placeholder: e.target.value })}
              placeholder={t("fields.placeholderText")}
              className="mt-1"
            />
          </div>
        )}

        {field.type === "select" && (
          <div>
            <Label className="text-xs text-slate-500">{t("fields.options")}</Label>
            <div className="mt-1 space-y-2">
              {(field.options || []).map((option, optIndex) => (
                <div key={optIndex} className="flex items-center gap-2">
                  <Input
                    value={option.label}
                    onChange={(e) => {
                      const newOptions = [...(field.options || [])];
                      newOptions[optIndex] = {
                        label: e.target.value,
                        value: e.target.value.toLowerCase().replace(/\s+/g, "-"),
                      };
                      onUpdate(field.id, { options: newOptions });
                    }}
                    placeholder={`Option ${optIndex + 1}`}
                    className="text-sm"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0 text-slate-400 hover:text-red-500"
                    onClick={() => {
                      const newOptions = (field.options || []).filter(
                        (_, i) => i !== optIndex
                      );
                      onUpdate(field.id, { options: newOptions });
                    }}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => {
                  const newOptions = [
                    ...(field.options || []),
                    { label: "", value: "" },
                  ];
                  onUpdate(field.id, { options: newOptions });
                }}
              >
                <Plus className="h-3 w-3 mr-1" />
                {t("fields.addOption")}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
