"use client";

import { useState, type FormEvent } from "react";
import { postJson, type FieldErrors } from "@/lib/api";
import { Field, FormSuccess, Honeypot, inputClass } from "./form";
import { buttonClass } from "./ui";

const topics = [
  { value: "general", label: "General enquiry" },
  { value: "programmes", label: "Programmes" },
  { value: "partnership", label: "Partnership" },
  { value: "volunteering", label: "Volunteering" },
];

export function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setSubmitting(true);
    setFormError("");

    const result = await postJson("/enquiries", {
      name: form.get("name"),
      email: form.get("email"),
      topic: form.get("topic"),
      message: form.get("message"),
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

  if (done) return <FormSuccess title="Message sent" message={done} />;

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-6">
      <Honeypot />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" required className={inputClass(errors.name)} />
        </Field>
        <Field label="Email" name="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" required className={inputClass(errors.email)} />
        </Field>
      </div>
      <Field label="Topic" name="topic" error={errors.topic}>
        <select id="topic" name="topic" defaultValue="general" className={inputClass(errors.topic)}>
          {topics.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Message" name="message" error={errors.message}>
        <textarea id="message" name="message" rows={6} required className={inputClass(errors.message)} />
      </Field>
      {formError && <p className="text-sm text-red-600">{formError}</p>}
      <button type="submit" disabled={submitting} className={buttonClass("primary", "md", "w-full sm:w-auto")}>
        {submitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
