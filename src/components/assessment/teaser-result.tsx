import { Lock } from "lucide-react";
import Button from "@/components/ui/button";
import ScoreGauge from "@/components/assessment/score-gauge";
import { CATEGORIES, RISK_BAND_INFO, type QuizResult } from "@/lib/quiz";

export default function TeaserResult({
  result,
  onContinue,
}: {
  result: QuizResult;
  onContinue: () => void;
}) {
  const bandInfo = RISK_BAND_INFO[result.riskBand];

  return (
    <div className="rounded-2xl border border-border-strong bg-card p-8 text-center sm:p-12">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Your results are in
      </p>

      <div className="mt-6 flex justify-center">
        <ScoreGauge scorePercent={result.overallScorePercent} />
      </div>

      <p
        className="mt-5 text-xl font-bold"
        style={{ color: bandInfo.colorVar }}
      >
        {result.riskBand}
      </p>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        {bandInfo.description}
      </p>

      <div className="mx-auto mt-8 max-w-md rounded-xl border border-dashed border-border-strong bg-background p-5">
        <p className="flex items-center justify-center gap-2 text-sm font-semibold text-foreground">
          <Lock className="h-4 w-4 text-primary" aria-hidden="true" />
          Full report locked
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          See your breakdown across {CATEGORIES.length} categories, every answer explained, and
          your prioritized action plan.
        </p>
      </div>

      <Button variant="primary" size="lg" className="mt-6" onClick={onContinue}>
        Unlock My Full Report
      </Button>
    </div>
  );
}
