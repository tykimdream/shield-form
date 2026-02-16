"use client";

import { FieldEditor } from "./field-editor";
import type { FormField } from "@/lib/types";

interface FormCanvasProps {
  fields: FormField[];
  onUpdateField: (id: string, updates: Partial<FormField>) => void;
  onDeleteField: (id: string) => void;
  onMoveField: (fromIndex: number, toIndex: number) => void;
}

export function FormCanvas({
  fields,
  onUpdateField,
  onDeleteField,
  onMoveField,
}: FormCanvasProps) {
  if (fields.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="rounded-full bg-slate-100 p-6 mb-4">
          <svg
            className="h-10 w-10 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-slate-700">No fields yet</h3>
        <p className="text-sm text-slate-500 mt-1 max-w-sm">
          Click a field type from the left panel to add it to your form.
          All responses will be E2E encrypted.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {fields.map((field, index) => (
        <FieldEditor
          key={field.id}
          field={field}
          index={index}
          onUpdate={onUpdateField}
          onDelete={onDeleteField}
          onMoveUp={(i) => {
            if (i > 0) onMoveField(i, i - 1);
          }}
          onMoveDown={(i) => {
            if (i < fields.length - 1) onMoveField(i, i + 1);
          }}
          isFirst={index === 0}
          isLast={index === fields.length - 1}
        />
      ))}
    </div>
  );
}
