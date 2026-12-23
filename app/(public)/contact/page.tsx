import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Container, PageHeader, revealDelay } from "@/components/ui";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Contacts" };

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="contacts"
        title="Get in Touch."
        lead="Questions about our programmes, interested in partnering with us, or want to volunteer? Send us a message and we'll reply by email."
      />
      <section className="section section-light">
        <Container>
          <div className="split" style={{ alignItems: "start" }}>
            <div data-reveal>
              <h3 style={{ fontSize: 26 }}>Visit or write to us</h3>
              <p style={{ marginTop: 24 }}>
                {site.address.map((line) => (
                  <span key={line} style={{ display: "block" }}>{line}</span>
                ))}
              </p>
              <p style={{ marginTop: 24 }}>
                <a href={`mailto:${site.email}`} className="text-gold">{site.email}</a>
              </p>
              <p>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              </p>
            </div>
            <div className="form-card" data-reveal style={revealDelay(1, 140)}>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
