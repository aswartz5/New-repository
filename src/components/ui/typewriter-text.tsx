"use client";

import { useState, useEffect } from "react";

const PHRASES = [
  "security.",
  "protection.",
  "growth.",
  "peace of mind.",
  "support.",
];

export default function TypewriterText() {
  const [text, setText] = useState(PHRASES[0]);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced) return;

    const phrase = PHRASES[phraseIdx];

    if (!deleting && text === phrase) {
      const t = setTimeout(() => setDeleting(true), 3000);
      return () => clearTimeout(t);
    }

    if (deleting && text === "") {
      const t = setTimeout(() => {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % PHRASES.length);
      }, 500);
      return () => clearTimeout(t);
    }

    // Slight random jitter on typing makes it feel human, not mechanical
    const delay = deleting ? 45 : 85 + Math.random() * 30;
    const t = setTimeout(() => {
      setText(
        deleting
          ? phrase.slice(0, text.length - 1)
          : phrase.slice(0, text.length + 1)
      );
    }, delay);

    return () => clearTimeout(t);
  }, [text, phraseIdx, deleting, reduced]);

  return (
    <>
      {text}
      {!reduced && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[0.85em] w-[3px] rounded-sm bg-primary align-middle animate-pulse"
        />
      )}
    </>
  );
}
