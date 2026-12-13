"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { postJson, type FieldErrors } from "@/lib/api";
import { interests } from "@/lib/content";
import { Field, FormSuccess, Honeypot, inputClass } from "./form";
import { buttonClass } from "./ui";

export function RegistrationForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setSubmitting(true);
    setFormError("");

    const result = await postJson("/members/register", {
      first_name: form.get("first_name"),
      last_name: form.get("last_name"),
      phone: form.get("phone"),
      email: form.get("email") || null,
      city: form.get("city") || null,
      interests: form.getAll("interests"),
      in_whatsapp_community: form.get("in_whatsapp_community") === "on",
      consent: form.get("consent") === "on",
      company: form.get("company") || null,
    });

    setSubmitting(false);
    if (result.ok) {
      setDone(result.message);
    } else {
      setErrors(result.fieldErrors);
      setFormError(result.message);
    }
  }

  if (done) return <FormSuccess title="You're registered" message={done} />;

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-6">
      <Honeypot />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="First name" name="first_name" error={errors.first_name}>
          <input id="first_name" name="first_name" autoComplete="given-name" required className={inputClass(errors.first_name)} />
        </Field>
        <Field label="Last name" name="last_name" error={errors.last_name}>
          <input id="last_name" name="last_name" autoComplete="family-name" required className={inputClass(errors.last_name)} />
        </Field>
      </div>

      <Field label="Phone number" name="phone" error={errors.phone}>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="024 123 4567"
          required
          className={inputClass(errors.phone)}
        />
        <p className="mt-1.5 text-xs text-muted">Use the number you use on WhatsApp.</p>
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Email" name="email" error={errors.email} optional>
          <input id="email" name="email" type="email" autoComplete="email" className={inputClass(errors.email)} />
        </Field>
        <Field label="City or town" name="city" error={errors.city} optional>
          <input id="city" name="city" autoComplete="address-level2" className={inputClass(errors.city)} />
        </Field>
      </div>

      <fieldset>
        <legend className="text-sm font-medium">
          Areas of interest <span className="font-normal text-muted">(optional)</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {interests.map((i) => (
            <label key={i.value} className="cursor-pointer">
              <input type="checkbox" name="interests" value={i.value} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm text-ink-soft transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:ring-2 peer-focus-visible:ring-gold/40">
                {i.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex items-start gap-3 text-sm text-ink-soft">
        <input type="checkbox" name="in_whatsapp_community" className="mt-0.5 h-4 w-4 accent-ink" />
        I&rsquo;m already in a Da&rsquo;at Elohim WhatsApp group or follow the channel.
      </label>

      <div className="rounded-xl bg-sand/70 p-4">
        <label className="flex items-start gap-3 text-sm leading-relaxed">
          <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 shrink-0 accent-ink" />
          <span>
            I consent to Da&rsquo;at Elohim storing and using my information to manage my membership and contact me, as
            described in the{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-gold">
              privacy notice
            </Link>
            .
          </span>
        </label>
        {errors.consent && <p className="mt-2 text-sm text-red-600">{errors.consent}</p>}
      </div>

      {formError && <p className="text-sm text-red-600">{formError}</p>}

      <button type="submit" disabled={submitting} className={buttonClass("primary", "md", "w-full sm:w-auto")}>
        {submitting ? "Registering…" : "Register"}
      </button>
    </form>
  );
}
