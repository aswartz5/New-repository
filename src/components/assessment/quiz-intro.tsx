import { ClipboardList, Clock, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/button";
import { QUESTIONS } from "@/lib/quiz";

export default function QuizIntro({ onStart }: { onStart: () => void }) {
  return (
    <div className="rounded-2xl border border-border-strong bg-card p-8 text-center sm:p-12">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        <ShieldCheck className="h-7 w-7" aria-hidden="true" />
      </span>
      <h2 className="mt-6 text-2xl font-bold text-foreground">
        Ready to see where you stand?
      </h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        {QUESTIONS.length}{" "}
        quick questions about your current setup — no technical jargon, no obligation.
        You&apos;ll get an instant risk score, then a full personalized report.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
          About 5 minutes
        </span>
        <span className="flex items-center gap-1.5">
          <ClipboardList className="h-4 w-4 text-primary" aria-hidden="true" />
          {QUESTIONS.length} questions
        </span>
      </div>

      <Button variant="primary" size="lg" className="mt-8" onClick={onStart}>
        Start the Assessment
      </Button>
    </div>
  );
}
