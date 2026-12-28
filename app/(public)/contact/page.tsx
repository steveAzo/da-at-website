import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { FormsClosed } from "@/components/form";
import { Container, Eyebrow } from "@/components/ui";
import { flags } from "@/lib/flags";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Container className="grid gap-16 py-20 md:py-28 lg:grid-cols-[2fr_3fr]">
      <div>
        <Eyebrow>Contact</Eyebrow>
        <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight md:text-5xl">Get in touch.</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-soft">
          Questions about our programmes, interested in partnering with us, or want to volunteer?{" "}
          {flags.formsOpen ? "Send us a message and we\u2019ll reply by email." : "We\u2019d love to hear from you."}
        </p>
      </div>
      <div className="rounded-3xl border border-line/70 bg-white/60 p-6 sm:p-10">
        {flags.formsOpen ? (
          <ContactForm />
        ) : (
          <FormsClosed
            title="Our contact form opens soon"
            message="Online messages will open here shortly. Until then, reach us through our community groups."
          />
        )}
      </div>
    </Container>
  );
}
