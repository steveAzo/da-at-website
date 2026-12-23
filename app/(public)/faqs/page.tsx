import type { Metadata } from "next";
import { FaqList } from "@/components/faq";
import { ButtonLink, Container, PageHeader, revealDelay, SectionTitle } from "@/components/ui";

export const metadata: Metadata = { title: "FAQs" };

export default function FaqsPage() {
  return (
    <>
      <PageHeader
        eyebrow="questions"
        title="Frequently Asked Questions."
        lead="Everything you might want to know before taking part in the life of the community."
      />
      <section className="section section-light">
        <Container>
          <div className="split" style={{ alignItems: "start" }}>
            <div data-reveal>
              <SectionTitle subtitle="answers" title="Good Questions Welcome" />
              <p style={{ marginTop: 24 }}>
                If your question isn't here, write to us. A real person will reply.
              </p>
              <div style={{ marginTop: 28 }}>
                <ButtonLink href="/contact" variant="simple">Ask us anything →</ButtonLink>
              </div>
            </div>
            <div className="faq-list-wrap" data-reveal style={revealDelay(1, 140)}>
              <FaqList />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
