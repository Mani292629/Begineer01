// ─── Input Types ──────────────────────────────────────────────────────────────
// Concept: TypeScript Interfaces with Optional Fields

import { ChangeEvent } from "react";

export interface InputProps {
  label?: string;
  type?: "text" | "email" | "password" | "number" | "tel";
  placeholder?: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
}
