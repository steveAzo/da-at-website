"use client";

import { useState } from "react";
import { faqs } from "@/lib/content";

export function FaqList() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div>
      {faqs.map((f, i) => (
        <div className="accordion-item" key={f.q}>
          <button
            type="button"
            className="accordion-q"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span>{f.q}</span>
            <span>{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <p className="accordion-a">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}
