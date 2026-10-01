import type { ReactNode } from "react";

type TextFieldProps = {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
  error?: string;
  hint?: ReactNode;
};

export function TextField({
  name,
  label,
  type = "text",
  placeholder,
  defaultValue,
  error,
  hint,
}: TextFieldProps) {
  const errorId = `${name}-error`;
  const hintId = `${name}-hint`;
  const describedBy = error ? errorId : hint ? hintId : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`min-h-11 w-full rounded-lg border bg-white px-3 text-base text-ink outline-none transition placeholder:text-ink-soft/60 focus:ring-2 sm:text-sm ${
          error
            ? "border-danger focus:border-danger focus:ring-danger/15"
            : "border-line focus:border-secondary focus:ring-secondary/15"
        }`}
      />
      {error ? (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-sm text-ink-soft">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
