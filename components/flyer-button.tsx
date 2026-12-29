"use client";

import Image from "next/image";
import { useRef } from "react";

/** A flyer thumbnail that opens the full flyer in a modal dialog. */
export function FlyerButton({ src, title, sizes }: { src: string; title: string; sizes: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="group/flyer relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-sand ring-1 ring-line/70"
        aria-label={`View the flyer for ${title}`}
      >
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-700 group-hover/flyer:scale-105"
        />
        <span className="absolute inset-x-3 bottom-3 rounded-full bg-ink/80 py-1.5 text-center text-xs font-medium text-paper opacity-0 backdrop-blur transition-opacity group-hover/flyer:opacity-100 group-focus-visible/flyer:opacity-100">
          View flyer
        </span>
      </button>

      <dialog
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        className="m-auto max-h-[92vh] max-w-[min(92vw,44rem)] overflow-visible bg-transparent p-0 backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
      >
        <Image
          src={src}
          alt={`Flyer for ${title}`}
          width={1080}
          height={1280}
          sizes="(min-width: 768px) 44rem, 92vw"
          className="h-auto max-h-[88vh] w-auto rounded-2xl"
        />
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="absolute -top-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full bg-paper text-ink shadow-lg transition-colors hover:bg-gold-soft"
          aria-label="Close"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
