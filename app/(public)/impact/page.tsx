import type { Metadata } from "next";
import { ImpactGrid } from "@/components/impact";
import { ButtonLink, Container, PageHeader } from "@/components/ui";
import { impactStories } from "@/lib/content";

export const metadata: Metadata = { title: "Impact" };

export default function ImpactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Impact"
        title="Stories of growth, in our members’ own words."
        lead="The best measure of our work is the people it shapes. Here are their stories, and the messages they share with our community."
      />
      <section className="bg-sand/50">
        <Container className="py-20 md:py-28">
          <ImpactGrid stories={impactStories} />
        </Container>
      </section>
      <section>
        <Container className="flex flex-col items-start justify-between gap-6 py-20 md:flex-row md:items-center">
          <div className="reveal">
            <h2 className="font-serif text-3xl tracking-tight">Has Da’at Elohim made a difference for you?</h2>
            <p className="mt-2 text-ink-soft">We would love to hear your story and, with your permission, share it.</p>
          </div>
          <ButtonLink href="/contact">Share your story</ButtonLink>
        </Container>
      </section>
    </>
  );
}
