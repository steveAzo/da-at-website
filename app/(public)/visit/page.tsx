import type { Metadata } from "next";
import { ButtonLink, Container, ImagePlaceholder, PageHeader, SectionTitle } from "@/components/ui";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Plan a Visit" };

export default function VisitPage() {
  return (
    <>
      <PageHeader
        eyebrow="plan a visit"
        title="Come and See."
        lead="You are welcome at any of our gatherings — online or in person. Here is what to expect."
      />
      <section className="section section-light">
        <Container>
          <div className="split">
            <div>
              <ImagePlaceholder label="Visit image placeholder" aspect="4 / 5" />
              <div className="split-image-caption" style={{ position: "static", maxWidth: "100%" }}>You\'re Welcome Here</div>
            </div>
            <div className="split-content">
              <SectionTitle subtitle="what to expect" title="A Welcoming Conversation" />
              <p>
                Come as you are. A typical gathering begins with a welcome, moves into a short contribution and then
                opens into discussion. You can take part as much as you like — listening is welcome too.
              </p>
              <p>
                Most engagements are held online through WhatsApp and our channel, with occasional in-person
                meetings in {site.location}.
              </p>
              <div style={{ marginTop: 28, lineHeight: 2 }}>
                <p style={{ margin: 0 }}><strong className="text-gold">Where:</strong> {site.address[0]}</p>
                <p style={{ margin: 0 }}><strong className="text-gold">When:</strong> Weekly, with dates on our events page</p>
                <p style={{ margin: 0 }}><strong className="text-gold">Contact:</strong> {site.email}</p>
              </div>
              <div style={{ marginTop: 30 }}>
                <ButtonLink href="/contact">Get in touch</ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
