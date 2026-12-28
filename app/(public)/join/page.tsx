import type { Metadata } from "next";
import { FormsClosed } from "@/components/form";
import { RegistrationForm } from "@/components/registration-form";
import { Container, Eyebrow } from "@/components/ui";
import { flags } from "@/lib/flags";

export const metadata: Metadata = { title: "Join" };

const benefits = [
  "Hear first about new leadership cohorts and how to apply",
  "Register for engagements and events",
  "Be first to access our resource library when it launches",
  "Help us understand and serve our community better",
];

export default function JoinPage() {
  return (
    <Container className="grid gap-16 py-20 md:py-28 lg:grid-cols-[2fr_3fr]">
      <div>
        <Eyebrow>Membership</Eyebrow>
        <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight md:text-5xl">Join the community.</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-soft">
          Already in one of our WhatsApp groups? Registering here gives us one accurate record of every member, so we
          can serve you better.
        </p>
        <ul className="mt-10 space-y-4">
          {benefits.map((b) => (
            <li key={b} className="flex gap-3 text-ink-soft">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              {b}
            </li>
          ))}
        </ul>
        {flags.formsOpen && <p className="mt-10 text-sm text-muted">It takes under three minutes.</p>}
      </div>
      <div className="rounded-3xl border border-line/70 bg-white/60 p-6 sm:p-10">
        {flags.formsOpen ? (
          <RegistrationForm />
        ) : (
          <FormsClosed
            title="Registration opens soon"
            message="We are putting the final pieces in place to keep your information safe. Online registration will open here shortly."
          />
        )}
      </div>
    </Container>
  );
}
