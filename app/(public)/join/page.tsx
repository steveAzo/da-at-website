import type { Metadata } from "next";
import { RegistrationForm } from "@/components/registration-form";
import { Container, PageHeader, revealDelay } from "@/components/ui";

export const metadata: Metadata = { title: "Join the Community" };

const benefits = [
  "Hear first about new leadership cohorts and how to apply",
  "Register for engagements and events",
  "Be first to access our resource library when it launches",
  "Help us understand and serve our community better",
];

export default function JoinPage() {
  return (
    <>
      <PageHeader
        eyebrow="membership"
        title="Join the Community."
        lead="Already in one of our WhatsApp groups? Registering here gives us one accurate record of every member, so we can serve you better."
      />
      <section className="section section-light">
        <Container>
          <div className="split" style={{ alignItems: "start" }}>
            <div data-reveal>
              <h3 style={{ fontSize: 26 }}>Why register?</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: "28px 0 0" }}>
                {benefits.map((b) => (
                  <li key={b} style={{ display: "flex", gap: 14, marginBottom: 18 }}>
                    <span style={{ color: "var(--gold)", fontSize: 20, lineHeight: 1 }}>•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: 30, fontSize: 14 }}>It takes under three minutes.</p>
            </div>
            <div className="form-card" data-reveal style={revealDelay(1, 140)}>
              <RegistrationForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
