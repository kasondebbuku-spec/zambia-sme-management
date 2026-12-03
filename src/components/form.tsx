"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import type { FormState } from "@/app/actions/result";
import { EyeIcon, EyeOffIcon } from "./icons";

export function Field({
  label,
  name,
  error,
  hint,
  ...input
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string; error?: string; hint?: string }) {
  const id = input.id ?? `f-${name}`;
  // Password boxes get a Show/Hide button, so people typing on a phone can check what they typed.
  const isPassword = input.type === "password";
  const [visible, setVisible] = useState(false);
  const type = isPassword && visible ? "text" : input.type;
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          {...input}
          type={type}
          {...(isPassword ? { autoCapitalize: "none", autoCorrect: "off", spellCheck: false } : {})}
          className={`w-full rounded-xl border bg-surface px-3.5 py-2.5 text-base shadow-[inset_0_1px_2px_rgb(43_29_20/0.04)] outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15 ${error ? "border-danger" : "border-line"} ${isPassword ? "pr-24" : ""} ${input.className ?? ""}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-controls={id}
            aria-pressed={visible}
            aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
            className="absolute inset-y-1 right-1 flex items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-muted transition hover:bg-sand hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/15"
          >
            {visible ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
            <span aria-hidden>{visible ? "Hide" : "Show"}</span>
          </button>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} className="text-sm text-danger">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="text-xs text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export function SubmitButton({ children, pending, variant = "primary" }: { children: React.ReactNode; pending?: string; variant?: "primary" | "secondary" }) {
  const { pending: busy } = useFormStatus();
  const styles = variant === "primary" ? "bg-brand text-white shadow-[0_8px_18px_-10px_rgb(180_68_28/0.9)] hover:bg-brand-dark" : "border border-line bg-surface hover:bg-sand";
  return (
    <button type="submit" disabled={busy} className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition disabled:opacity-60 ${styles}`}>
      {busy ? (pending ?? "Saving…") : children}
    </button>
  );
}

export function FormMessage({ state }: { state: FormState }) {
  if (state?.error)
    return (
      <p role="alert" className="rounded-xl bg-danger-soft px-3 py-2 text-sm text-danger">
        {state.error}
      </p>
    );
  if (state?.ok)
    return (
      <p role="status" className="rounded-xl bg-good-soft px-3 py-2 text-sm text-good">
        {state.ok}
      </p>
    );
  return null;
}
