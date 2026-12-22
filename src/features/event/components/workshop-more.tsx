"use client";

import { useId, useState, type ReactNode } from "react";

/** A workshop's summary and, below it, the details behind a More/Less button. Both grow and shrink together. */
export function WorkshopMore({ summary, clamp, children }: { summary: string; clamp: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  function toggle(button: HTMLButtonElement) {
    const card = button.closest("li");
    // Closing from the end of a long agenda would leave the visitor below the card: go back to its top.
    if (open && card && card.getBoundingClientRect().top < 0) card.scrollIntoView();
    setOpen(!open);
  }

  return (
    <div className="workshop-more" data-open={open}>
      {clamp ? <div className="workshop-clamp"><p className="workshop-summary">{summary}</p></div> : <p className="workshop-summary">{summary}</p>}
      <div id={id} className="workshop-details" inert={!open}><div><div className="workshop-details-inner">{children}</div></div></div>
      <button type="button" className="workshop-toggle" aria-expanded={open} aria-controls={id} onClick={(e) => toggle(e.currentTarget)}>
        {open ? "Less" : "More"}<span aria-hidden="true">↓</span>
      </button>
    </div>
  );
}
