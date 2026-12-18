"use client";

import { useEffect, useState } from "react";

const navigation = [
  ["About", "about"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Agentic", "agentic-engineering"],
  ["Work", "portfolio"],
  ["Approach", "approach"],
  ["Contact", "contact"],
] as const;

export default function SectionNav() {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const sections = navigation.map(([, id]) => document.getElementById(id)).reverse();

    function sync() {
      const anchorOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const line = Math.max(window.innerHeight * 0.3, anchorOffset + 1);
      const current = sections.find((section) => section && section.getBoundingClientRect().top <= line);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? "contact" : current?.id);
    }

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return (
    <nav aria-label="Main navigation">
      {navigation.map(([label, id]) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
      ))}
    </nav>
  );
}
