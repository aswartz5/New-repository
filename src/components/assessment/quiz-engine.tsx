"use client";

import { useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import QuizIntro from "@/components/assessment/quiz-intro";
import QuizProgress from "@/components/assessment/quiz-progress";
import QuestionStep from "@/components/assessment/question-step";
import TeaserResult from "@/components/assessment/teaser-result";
import ContactCaptureForm, {
  type SubmissionMeta,
} from "@/components/assessment/contact-capture-form";
import ResultsReport from "@/components/assessment/results-report";
import {
  ANSWER_LABELS,
  QUESTIONS,
  scoreQuiz,
  type Answers,
  type AnswerOption,
  type ContactInfo,
} from "@/lib/quiz";

type Phase = "intro" | "quiz" | "teaser" | "capture" | "report";

export default function QuizEngine() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [contact, setContact] = useState<ContactInfo | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const currentQuestion = QUESTIONS[index];
  const result =
    phase === "teaser" || phase === "capture" || phase === "report"
      ? scoreQuiz(answers, contact?.employeeCount)
      : null;

  function handleAnswer(option: AnswerOption) {
    const nextAnswers = { ...answers, [currentQuestion.id]: option };
    setAnswers(nextAnswers);

    sendGAEvent("event", "assessment_question_answered", {
      question_id: currentQuestion.id,
      question_number: index + 1,
      total_questions: QUESTIONS.length,
      category: currentQuestion.category,
    });

    if (index < QUESTIONS.length - 1) {
      setIndex(index + 1);
    } else {
      sendGAEvent("event", "assessment_completed", {
        overall_score_percent: scoreQuiz(nextAnswers).overallScorePercent,
      });
      setPhase("teaser");
    }
  }

  function handleBack() {
    setIndex((i) => Math.max(0, i - 1));
  }

  async function handleCapture(info: ContactInfo, meta: SubmissionMeta) {
    setContact(info);
    setSubmitting(true);

    const finalResult = scoreQuiz(answers, info.employeeCount);

    sendGAEvent("event", "assessment_contact_submitted", {
      recommended_tier: finalResult.recommendedTier,
      risk_band: finalResult.riskBand,
      overall_score_percent: finalResult.overallScorePercent,
      employee_count: info.employeeCount,
    });

    const payload = {
      submittedAt: new Date().toISOString(),
      contact: info,
      security: meta,
      assessment: {
        overallScorePercent: finalResult.overallScorePercent,
        riskBand: finalResult.riskBand,
        recommendedTier: finalResult.recommendedTier,
        categoryScores: finalResult.categoryScores,
        answers: finalResult.questionResults.map((r) => ({
          question: r.question.text,
          category: r.question.category,
          answer: ANSWER_LABELS[r.answer],
          severity: r.question.weight >= 8 ? "critical" : r.question.weight >= 6 ? "high" : "moderate",
        })),
      },
    };

    try {
      await fetch("/api/assessment-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      // Non-blocking: the visitor still gets their report even if delivery
      // to the CRM fails; the API route already logs the payload server-side.
    } finally {
      setSubmitting(false);
      setPhase("report");
    }
  }

  return (
    <div>
      {phase === "intro" && (
        <QuizIntro
          onStart={() => {
            sendGAEvent("event", "assessment_started", {});
            setPhase("quiz");
          }}
        />
      )}

      {phase === "quiz" && (
        <div>
          <QuizProgress
            current={index}
            total={QUESTIONS.length}
            category={currentQuestion.category}
          />
          <QuestionStep
            question={currentQuestion}
            onAnswer={handleAnswer}
            onBack={index > 0 ? handleBack : undefined}
          />
        </div>
      )}

      {phase === "teaser" && result && (
        <TeaserResult result={result} onContinue={() => setPhase("capture")} />
      )}

      {phase === "capture" && (
        <ContactCaptureForm onSubmit={handleCapture} submitting={submitting} />
      )}

      {phase === "report" && result && contact && (
        <ResultsReport result={result} contact={contact} />
      )}
    </div>
  );
}
