import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHeader, revealDelay, SectionTitle } from "@/components/ui";
import { posts } from "@/lib/content";

export const metadata: Metadata = { title: "Journal" };

export default function JournalPage() {
  return (
    <>
      <PageHeader
        eyebrow="from our journal"
        title="The Church Life."
        lead="Reflections, teaching and stories from the people who make up our community."
      />
      <section className="section section-light">
        <Container>
          <SectionTitle subtitle="all articles" title="Recent Writing" />
          <div style={{ height: 44 }} />
          <div className="card-grid card-grid-4">
            {posts.map((p, i) => (
              <Link href={`/journal/${p.slug}`} key={p.slug} className="card" data-reveal style={revealDelay(i, 110)}>
                <div className="card-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.title} loading="lazy" />
                </div>
                <div className="card-body">
                  <span className="card-cat">{p.category}</span>
                  <h3 className="card-title">{p.title}</h3>
                  <div className="card-meta"><span>{p.date}</span></div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
