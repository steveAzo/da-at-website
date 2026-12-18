import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy Notice" };

const sections = [
  {
    title: "Who we are",
    body: "Da'at Elohim is the data controller for the personal information you share through this website. We process it in line with Ghana's Data Protection Act, 2012 (Act 843).",
  },
  {
    title: "What we collect",
    body: "When you register, we collect your name, phone number, and optionally your email address, city and areas of interest. When you contact us, we collect your name, email address and message.",
  },
  {
    title: "Why we collect it",
    body: "To keep an accurate record of our members, to tell you about programmes, engagements and opportunities, and to respond to your enquiries. We collect only what we need for these purposes.",
  },
  {
    title: "Sensitive information",
    body: "Because Da'at Elohim is a faith-based community, membership may indicate religious belief, which the law treats as special personal data. We process it only with your explicit consent and limit access to authorised members of our executive team.",
  },
  {
    title: "Who can see it",
    body: "Only authorised executives and administrators, each limited to what their role requires. Access to member records is logged. We do not sell your information or share it with third parties for marketing.",
  },
  {
    title: "How long we keep it",
    body: "For as long as you remain a member, and for a limited period afterwards to keep accurate records. You may ask us to delete your information at any time.",
  },
  {
    title: "Your rights",
    body: "You may ask to see the information we hold about you, to correct it, or to have it deleted. You may withdraw your consent at any time. To do so, contact us through the contact page.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="privacy"
        title="How We Handle Your Information."
        lead="We take the trust of our members seriously. This notice explains what we collect, why, and the choices you have."
      />
      <section className="section section-light">
        <Container>
          <div style={{ maxWidth: 860 }}>
            {sections.map((s) => (
              <div className="accordion-item" key={s.title}>
                <h3 style={{ fontSize: 22, padding: "26px 0 0" }}>{s.title}</h3>
                <p style={{ padding: "14px 0 26px" }}>{s.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
