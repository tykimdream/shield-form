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
import type { FieldType } from "@/lib/types";

const FIELD_TYPES: { type: FieldType; label: string; icon: React.ReactNode }[] = [
  { type: "text", label: "Text", icon: <Type className="h-4 w-4" /> },
  { type: "email", label: "Email", icon: <Mail className="h-4 w-4" /> },
  { type: "textarea", label: "Long Text", icon: <AlignLeft className="h-4 w-4" /> },
  { type: "number", label: "Number", icon: <Hash className="h-4 w-4" /> },
  { type: "select", label: "Dropdown", icon: <List className="h-4 w-4" /> },
  { type: "checkbox", label: "Checkbox", icon: <CheckSquare className="h-4 w-4" /> },
  { type: "date", label: "Date", icon: <Calendar className="h-4 w-4" /> },
  { type: "file", label: "File Upload", icon: <Paperclip className="h-4 w-4" /> },
];

interface FieldPaletteProps {
  onAddField: (type: FieldType) => void;
}

export function FieldPalette({ onAddField }: FieldPaletteProps) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">
        Add Field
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
