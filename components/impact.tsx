import Link from "next/link";
import type { ImpactStory } from "@/lib/content";
import { Portrait } from "./portrait";

export function ImpactCard({ story }: { story: ImpactStory }) {
  return (
    <figure className="reveal flex h-full flex-col rounded-3xl border border-line/70 bg-paper p-8 md:p-10">
      <span className="font-serif text-6xl leading-none text-gold/70" aria-hidden="true">
        &ldquo;
      </span>
      <blockquote className="mt-2 flex-1 font-serif text-xl leading-relaxed text-ink md:text-2xl">{story.quote}</blockquote>
      <figcaption className="mt-8 flex items-center gap-4 border-t border-line/70 pt-6">
        {story.photo && (
          <Portrait name={story.name} photo={story.photo} sizes="48px" className="h-12 w-12 shrink-0 rounded-full" />
        )}
        <div className="min-w-0">
          <p className="font-medium">{story.name}</p>
          <p className="text-sm text-muted">{story.context}</p>
        </div>
        <span className="ml-auto rounded-full bg-sand px-3 py-1 text-xs text-ink-soft">
          {story.kind === "story" ? "Story" : "Message"}
        </span>
      </figcaption>
    </figure>
  );
}

export function ImpactEmpty() {
  return (
    <div className="reveal relative overflow-hidden rounded-3xl border border-line/70 bg-paper p-10 md:p-14">
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold-soft blur-2xl" aria-hidden="true" />
      <div className="relative max-w-2xl">
        <span className="font-serif text-7xl leading-none text-gold/60" aria-hidden="true">
          &ldquo;
        </span>
        <p className="mt-2 font-serif text-2xl leading-snug md:text-3xl">Our first stories are on their way.</p>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Every cohort and gathering leaves its mark. We are collecting stories and messages from our members and will
          share them here.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink underline-offset-4 hover:underline"
        >
          Share your story <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}

export function ImpactGrid({ stories, limit }: { stories: ImpactStory[]; limit?: number }) {
  if (stories.length === 0) return <ImpactEmpty />;
  const shown = limit ? stories.slice(0, limit) : stories;
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {shown.map((s) => (
        <ImpactCard key={s.name + s.quote.slice(0, 24)} story={s} />
      ))}
    </div>
  );
}
