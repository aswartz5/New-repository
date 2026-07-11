"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import SiteLogo from "@/components/ui/site-logo";
import { NAV_LINKS, SITE_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        aria-hidden="true"
      />
      <Container>
        <nav className="flex h-18 items-center justify-between py-4" aria-label="Primary">
          <Link href="/" className="flex items-center" aria-label={SITE_NAME}>
            <SiteLogo />
          </Link>

          <div className="hidden items-center gap-1 rounded-full border border-border-strong bg-card/40 p-1.5 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-4 py-1.5 text-sm font-medium transition-colors hover:bg-card hover:text-foreground",
                  pathname === link.href ? "bg-card text-foreground" : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Button href="/contact" variant="outline" size="md">
              Contact Us
            </Button>
            <Button href="/assessment" variant="primary" size="md">
              Free Assessment
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2.5 text-foreground lg:hidden cursor-pointer"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </Container>

      <div
        id="mobile-nav"
        inert={!open}
        className={cn(
          "overflow-hidden border-t border-border bg-background transition-[max-height] duration-300 ease-out lg:hidden",
          open ? "max-h-[28rem]" : "max-h-0 border-t-0"
        )}
      >
        <Container className="flex flex-col gap-1 py-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-card"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-3 flex flex-col gap-3 px-3">
            <Button href="/contact" variant="outline" size="md" className="w-full">
              Contact Us
            </Button>
            <Button href="/assessment" variant="primary" size="md" className="w-full">
              Free Assessment
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
