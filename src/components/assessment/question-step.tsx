import { ArrowLeft } from "lucide-react";
import { ANSWER_LABELS, type AnswerOption, type Question } from "@/lib/quiz";

export default function QuestionStep({
  question,
  onAnswer,
  onBack,
}: {
  question: Question;
  onAnswer: (option: AnswerOption) => void;
  onBack?: () => void;
}) {
  return (
    <div className="rounded-2xl border border-border-strong bg-card p-8 sm:p-10">
      <h2 className="text-balance text-xl font-bold leading-snug text-foreground sm:text-2xl">
        {question.text}
      </h2>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {question.options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onAnswer(option)}
            className="cursor-pointer rounded-xl border border-border-strong bg-background px-5 py-4 text-left text-sm font-semibold text-foreground transition-all duration-150 hover:border-primary hover:bg-primary/10 hover:text-primary"
          >
            {ANSWER_LABELS[option]}
          </button>
        ))}
      </div>

      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="mt-6 flex cursor-pointer items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back
        </button>
      )}
    </div>
  );
}
