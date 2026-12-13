import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Base = { label: string; name: string; hint?: ReactNode; className?: string; required?: boolean };

export function Field({
  label,
  name,
  hint,
  className,
  required,
  type = "text",
  defaultValue,
  placeholder,
  min,
}: Base & {
  type?: string;
  defaultValue?: string | number | null;
  placeholder?: string;
  min?: number;
}) {
  return (
    <div className={className}>
      <label className="label" htmlFor={name}>
        {label} {required && <span className="text-brand">*</span>}
      </label>
      <input
        key={defaultValue !== undefined ? String(defaultValue ?? "") : undefined}
        id={name}
        name={name}
        type={type}
        required={required}
        min={min}
        defaultValue={defaultValue ?? ""}
        placeholder={placeholder}
        className="input"
      />
      {hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function TextArea({
  label,
  name,
  hint,
  className,
  required,
  defaultValue,
  rows = 4,
  placeholder,
}: Base & { defaultValue?: string | null; rows?: number; placeholder?: string }) {
  return (
    <div className={className}>
      <label className="label" htmlFor={name}>
        {label} {required && <span className="text-brand">*</span>}
      </label>
      <textarea
        key={defaultValue !== undefined ? String(defaultValue ?? "") : undefined}
        id={name}
        name={name}
        rows={rows}
        required={required}
        defaultValue={defaultValue ?? ""}
        placeholder={placeholder}
        className="input resize-y"
      />
      {hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function Checkbox({
  label,
  name,
  defaultChecked,
  hint,
  className,
}: Omit<Base, "required"> & { defaultChecked?: boolean }) {
  return (
    <label className={cn("flex cursor-pointer items-start gap-3 rounded-lg border border-line bg-card p-3.5", className)}>
      <input
        key={defaultChecked !== undefined ? String(defaultChecked) : undefined}
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="mt-0.5 h-4 w-4 accent-[var(--color-brand)]"
      />
      <span>
        <span className="block text-sm font-medium text-ink">{label}</span>
        {hint && <span className="block text-xs text-muted">{hint}</span>}
      </span>
    </label>
  );
}

export function Select({
  label,
  name,
  options,
  defaultValue,
  className,
  required,
}: Base & { options: { value: string; label: string }[]; defaultValue?: string }) {
  return (
    <div className={className}>
      <label className="label" htmlFor={name}>
        {label} {required && <span className="text-brand">*</span>}
      </label>
      <select
        key={defaultValue !== undefined ? defaultValue : undefined}
        id={name}
        name={name}
        defaultValue={defaultValue}
        required={required}
        className="input"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function Card({
  title,
  description,
  children,
  action,
  className,
}: {
  title?: string;
  description?: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-xl border border-line bg-card p-6", className)}>
      {(title || action) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && <h2 className="text-lg font-semibold text-ink">{title}</h2>}
            {description && <p className="mt-0.5 text-sm text-muted">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function AdminPageHeader({
  title,
  description,
  action,
  back,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  back?: ReactNode;
}) {
  return (
    <div className="mb-8">
      {back}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h1>
          {description && <p className="mt-1 text-sm text-muted">{description}</p>}
        </div>
        {action}
      </div>
    </div>
  );
}
