// ─── Reusable Button Component ────────────────────────────────────────────────
// Concept #10: Reusable Button Component
// Concept #2 : Functional Components with Props
// Concept #4 : Event Handling with Types

import type { ButtonProps } from "../../types/button";

const Button = ({
  label,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  fullWidth = false,
  onClick,
}: ButtonProps) => {

  const classes = [
    "btn",
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? "btn--full" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default Button;
