"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Cookie } from "lucide-react";
import Button from "@/components/ui/button";
import Container from "@/components/ui/container";

const STORAGE_KEY = "cookie-consent";
type Consent = "accepted" | "declined";

export default function CookieConsent({ gaId }: { gaId?: string }) {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "accepted" || stored === "declined") {
      setConsent(stored);
    }
    setReady(true);
  }, []);

  function choose(value: Consent) {
    window.localStorage.setItem(STORAGE_KEY, value);
    setConsent(value);
  }

  return (
    <>
      {gaId && consent === "accepted" && <GoogleAnalytics gaId={gaId} />}

      {ready && consent === null && (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border-strong bg-card/95 backdrop-blur-sm">
          <Container>
            <div className="flex flex-col items-center gap-4 py-5 sm:flex-row sm:justify-between">
              <p className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                <Cookie className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  We use cookies for analytics to understand how visitors use this site. See our{" "}
                  <Link href="/privacy" className="font-medium text-primary hover:text-primary-hover">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </p>
              <div className="flex shrink-0 gap-3">
                <Button variant="outline" size="md" onClick={() => choose("declined")}>
                  Decline
                </Button>
                <Button variant="primary" size="md" onClick={() => choose("accepted")}>
                  Accept
                </Button>
              </div>
            </div>
          </Container>
        </div>
      )}
    </>
  );
}
