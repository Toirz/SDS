"use client";

import { useEffect, useRef, useState } from "react";

export function MobileNavigation({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 768px)");
    function onResize() { if (desktop.matches) setOpen(false); }
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <div className="mobile-navigation">
      <button ref={toggleRef} className="menu-toggle" type="button" aria-expanded={open}
        aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
        <span className={`menu-lines ${open ? "is-open" : ""}`} aria-hidden="true"><i /><i /></span>
      </button>
      <nav id="mobile-menu" aria-label="Mobile navigation" hidden={!open} onClick={(event) => {
        const href = (event.target as Element).closest("a")?.getAttribute("href");
        if (!href) return;
        setOpen(false);
        document.getElementById(href.split("#")[1])?.focus({ preventScroll: true });
      }}>
        {links.map(({ href, label }) => <a key={href} href={href}>{label}<span aria-hidden="true">↗</span></a>)}
      </nav>
    </div>
  );
}
