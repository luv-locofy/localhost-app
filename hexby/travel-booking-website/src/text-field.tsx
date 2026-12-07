import { useId, useState } from "react";
import type { ComponentType } from "react";
import { MapPin } from "lucide-react";

type TextFieldProps = {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  type?: string;
  error?: string;
  hint?: string;
  icon?: ComponentType<{ className?: string }> | null;
  min?: string;
  autoComplete?: string;
  inputMode?: "text" | "numeric" | "email" | "tel";
  maxLength?: number;
};

export default function TextField({
  label = "Destination",
  placeholder = "City, region or country",
  value,
  onChange,
  type = "text",
  error,
  hint,
  icon = MapPin,
  min,
  autoComplete,
  inputMode,
  maxLength,
}: TextFieldProps) {
  const id = useId();
  const [inner, setInner] = useState("");
  const current = value ?? inner;
  const Icon = icon;
  const msgId = `${id}-msg`;

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </label>
      <div
        className={`flex h-12 items-center gap-2 rounded-xl border bg-white px-3 transition-colors focus-within:ring-2 ${
          error
            ? "border-rose-400 focus-within:ring-rose-100"
            : "border-slate-200 focus-within:border-teal-600 focus-within:ring-teal-100"
        }`}
      >
        {Icon && <Icon className="h-4 w-4 shrink-0 text-slate-400" />}
        <input
          id={id}
          type={type}
          value={current}
          min={min}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          maxLength={maxLength}
          aria-invalid={!!error}
          aria-describedby={error || hint ? msgId : undefined}
          onChange={(e) => {
            setInner(e.target.value);
            onChange?.(e.target.value);
          }}
          className="w-full min-w-0 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
        />
      </div>
      {error ? (
        <p id={msgId} className="text-xs font-medium text-rose-600">{error}</p>
      ) : hint ? (
        <p id={msgId} className="text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
}
