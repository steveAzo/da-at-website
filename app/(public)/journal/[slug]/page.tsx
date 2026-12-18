import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ButtonLink, Container } from "@/components/ui";
import { posts } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return { title: post?.title ?? "Article" };
}

function ArticleFallback() {
  return (
    <div aria-hidden="true">
      <div style={{ height: 16, width: 120, background: "var(--sand)" }} />
      <div style={{ height: 56, width: "80%", background: "var(--sand)", margin: "20px 0" }} />
      <div style={{ height: 14, width: 160, background: "var(--sand)", marginBottom: 36 }} />
      <div className="card-image" style={{ background: "var(--sand)", marginBottom: 44 }} />
      <div style={{ height: 16, width: "100%", background: "var(--sand)", marginBottom: 14 }} />
      <div style={{ height: 16, width: "92%", background: "var(--sand)" }} />
    </div>
  );
}

async function Article({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <span className="card-cat">{post.category}</span>
      <h1 style={{ fontSize: "clamp(34px, 4vw, 56px)", margin: "14px 0 18px" }}>{post.title}</h1>
      <p className="card-meta" style={{ marginBottom: 36 }}>{post.date}</p>
      <div className="card-image" style={{ marginBottom: 44 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.image} alt={post.title} />
      </div>
      <div className="article-body">
        {post.body.map((para) => (
          <p key={para} style={{ marginBottom: 26, fontSize: 18 }}>{para}</p>
        ))}
      </div>
      <div style={{ marginTop: 50, paddingTop: 34, borderTop: "1px solid var(--line)" }}>
        <ButtonLink href="/join" variant="primary">Join the conversation</ButtonLink>
      </div>
    </>
  );
}

export default function ArticlePage({ params }: Props) {
  return (
    <article className="section section-light">
      <Container>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <Link href="/journal" className="btn btn-simple" style={{ marginBottom: 28 }}>
            ← Back to journal
          </Link>
          <Suspense fallback={<ArticleFallback />}>
            <Article params={params} />
          </Suspense>
        </div>
      </Container>
    </article>
  );
}
