"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, ChevronDown, Bot, Search, Sparkle, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const PROVIDERS = [
  {
    name: "ChatGPT",
    icon: Bot,
    buildUrl: (prompt: string) => `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`,
  },
  {
    name: "Claude",
    icon: Sparkles,
    buildUrl: (prompt: string) => `https://claude.ai/new?q=${encodeURIComponent(prompt)}`,
  },
  {
    name: "Perplexity",
    icon: Search,
    buildUrl: (prompt: string) =>
      `https://www.perplexity.ai/search?q=${encodeURIComponent(prompt)}`,
  },
  {
    name: "Google AI",
    icon: Sparkle,
    buildUrl: (prompt: string) =>
      `https://www.google.com/search?q=${encodeURIComponent(prompt)}&udm=50`,
  },
];

export default function SummarizeWithAI({ url }: { url: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const prompt = `Summarize the content on this page only: ${url}`;

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 rounded-2xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary/15"
      >
        <span className="flex items-center gap-2">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Summarize with AI
        </span>
        <ChevronDown
          className={cn("h-4 w-4 shrink-0 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-border-strong bg-card shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
          {PROVIDERS.map((provider) => {
            const Icon = provider.icon;
            return (
              <a
                key={provider.name}
                href={provider.buildUrl(prompt)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 text-sm text-foreground transition-colors last:border-b-0 hover:bg-background-alt"
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  {provider.name}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
