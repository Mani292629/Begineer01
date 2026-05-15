// ─── Button Types ─────────────────────────────────────────────────────────────
// Concept: TypeScript Union Types & Interfaces

export type ButtonVariant = "primary" | "danger" | "ghost" | "success";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  fullWidth?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
