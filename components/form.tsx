import type { ReactNode } from "react";

const inputBase =
  "mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/70 transition-colors focus:outline-none focus:ring-2 focus:ring-gold/30";

export function inputClass(error?: string) {
  return `${inputBase} ${error ? "border-red-400 focus:border-red-400" : "border-line focus:border-gold"}`;
}

export function Field({
  label,
  name,
  error,
  optional,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
        {optional && <span className="ml-1 font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  );
}

/** Hidden field that only bots fill in. The backend ignores submissions where it has a value. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Company
        <input type="text" name="company" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

/** Shown in place of a form while SITE_FORMS_OPEN is off. */
export function FormsClosed({ title, message }: { title: string; message: string }) {
  return (
    <div className="flex h-full flex-col justify-center rounded-2xl p-4 text-center sm:p-8">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-soft text-gold">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      </div>
      <h2 className="mt-6 font-serif text-2xl">{title}</h2>
      <p className="mx-auto mt-2 max-w-sm leading-relaxed text-ink-soft">{message}</p>
    </div>
  );
}

export function FormSuccess({ title, message }: { title: string; message: string }) {
  return (
    <div className="rounded-2xl border border-line/70 bg-white p-10 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-soft text-gold">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12l5 5L20 7" />
        </svg>
      </div>
      <h2 className="mt-6 font-serif text-2xl">{title}</h2>
      <p className="mt-2 text-ink-soft">{message}</p>
    </div>
  );
}
