// ─── Reusable Input Component ──────────────────────────────────────────────────
// Concept #11: Reusable Input Component
// Concept #2 : Functional Components with Props
// Concept #4 : Event Handling with Types

import type { InputProps } from "../../types/input";

const Input = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  helperText,
  disabled = false,
  required = false,
  id,
}: InputProps) => {

  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="input-group">

      {/* Label */}
      {label && (
        <label
          htmlFor={inputId}
          className={`input-label ${required ? "input-label--required" : ""}`}
        >
          {label}
        </label>
      )}

      {/* Input Field */}
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className={`input-field ${error ? "input-field--error" : ""}`}
      />

      {/* Error Message */}
      {error && (
        <span className="input-error">
          ⚠ {error}
        </span>
      )}

      {/* Helper Text */}
      {!error && helperText && (
        <span className="input-helper">
          {helperText}
        </span>
      )}

    </div>
  );
};

export default Input;
