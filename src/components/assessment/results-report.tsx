import { CheckCircle2, XCircle, HelpCircle, MinusCircle } from "lucide-react";
import Button from "@/components/ui/button";
import ScoreGauge from "@/components/assessment/score-gauge";
import {
  ANSWER_LABELS,
  CATEGORIES,
  RISK_BAND_INFO,
  TIER_INFO,
  getAnswerStatus,
  type AnswerStatus,
  type ContactInfo,
  type QuizResult,
} from "@/lib/quiz";

const STATUS_ICON: Record<AnswerStatus, typeof CheckCircle2> = {
  good: CheckCircle2,
  partial: HelpCircle,
  bad: XCircle,
  neutral: MinusCircle,
};

const STATUS_COLOR: Record<AnswerStatus, string> = {
  good: "text-success",
  partial: "text-primary",
  bad: "text-destructive",
  neutral: "text-muted-foreground",
};

export default function ResultsReport({
  result,
  contact,
}: {
  result: QuizResult;
  contact: ContactInfo;
}) {
  const bandInfo = RISK_BAND_INFO[result.riskBand];
  const tierInfo = TIER_INFO[result.recommendedTier];

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-border-strong bg-card p-8 text-center sm:p-12">
        <p className="text-sm text-muted-foreground">
          Assessment results for{" "}
          <span className="font-semibold text-foreground">
            {contact.companyName || `${contact.firstName} ${contact.lastName}`}
          </span>
        </p>
        <div className="mt-6 flex justify-center">
          <ScoreGauge scorePercent={result.overallScorePercent} size={180} />
        </div>
        <p className="mt-5 text-2xl font-bold" style={{ color: bandInfo.colorVar }}>
          {result.riskBand}
        </p>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
          {bandInfo.description}
        </p>
      </div>

      <div className="rounded-2xl border border-border-strong bg-card p-8">
        <h3 className="text-lg font-bold text-foreground">Category Breakdown</h3>
        <div className="mt-6 space-y-5">
          {result.categoryScores.map((cat) => (
            <div key={cat.category}>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">{cat.category}</span>
                <span className="text-muted-foreground">{cat.scorePercent}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-700 ease-out"
                  style={{ width: `${cat.scorePercent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border-strong bg-card p-8">
        <h3 className="text-lg font-bold text-foreground">Your Answers, Explained</h3>
        <div className="mt-6 space-y-8">
          {CATEGORIES.map((category) => {
            const items = result.questionResults.filter(
              (r) => r.question.category === category
            );
            return (
              <div key={category}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {category}
                </h4>
                <div className="mt-3 space-y-4">
                  {items.map((item) => {
                    const status = getAnswerStatus(item.question, item.answer);
                    const Icon = STATUS_ICON[status];
                    return (
                      <div
                        key={item.question.id}
                        className="rounded-xl border border-border p-4"
                      >
                        <div className="flex items-start gap-3">
                          <Icon
                            className={`mt-0.5 h-5 w-5 shrink-0 ${STATUS_COLOR[status]}`}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-sm font-semibold text-foreground">
                              {item.question.text}
                            </p>
                            <p className="mt-1 text-xs font-semibold">
                              <span className="text-muted-foreground">Your answer: </span>
                              <span className={STATUS_COLOR[status]}>
                                {ANSWER_LABELS[item.answer]}
                              </span>
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                              {item.question.whyItMatters}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-primary bg-card p-8 text-center sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Recommended for you
        </p>
        <h3 className="mt-2 text-2xl font-bold text-foreground">{result.recommendedTier}</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          {tierInfo.blurb}
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/services" variant="primary" size="lg">
            See Plans &amp; Pricing
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Talk to Our Team
          </Button>
        </div>
      </div>
    </div>
  );
}
