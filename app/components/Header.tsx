"use client";

import { useEffect, useState } from "react";
import { site } from "../content";

const links = [
  ["About", "about"],
  ["What I treat", "treat"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Education", "education"],
  ["Contact", "contact"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="header-name" href="#top" onClick={() => setOpen(false)}>
          {site.name}
        </a>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="menu" className={open ? "nav nav-open" : "nav"} aria-label="Sections">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={current === id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
