export type FieldType = "text" | "email" | "textarea" | "select" | "checkbox" | "number" | "date" | "file";

export interface SelectOption {
  label: string;
  value: string;
}

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  required: boolean;
  options?: SelectOption[]; // for select type
}

export interface FormData {
  id: string;
  title: string;
  description?: string;
  fields: FormField[];
  published: boolean;
  publicKey: string;
  createdAt: string;
  updatedAt: string;
  _count?: {
    responses: number;
  };
}
