import type { Metadata } from "next";
import { Home, PhoneCall, Search } from "lucide-react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="bg-grid bg-glow flex min-h-[70vh] items-center py-20">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <span className="inline-flex items-center rounded-full border border-border-strong bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            404
          </span>
          <h1 className="text-balance mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            This page went dark
          </h1>
          <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            The page you're looking for doesn't exist, moved, or the link is out of date. Let's
            get you back on track.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/" variant="primary" size="lg" icon={<Home className="h-5 w-5" aria-hidden="true" />}>
              Back to Home
            </Button>
            <Button
              href="/resources"
              variant="outline"
              size="lg"
              icon={<Search className="h-5 w-5" aria-hidden="true" />}
            >
              Browse Resources
            </Button>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Still stuck?{" "}
            <a href="/contact" className="inline-flex items-center gap-1.5 font-medium text-primary hover:text-primary-hover">
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              Contact our team
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}
