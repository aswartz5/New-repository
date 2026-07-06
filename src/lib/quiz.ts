export type ContactInfo = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  companyName: string;
  employeeCount: string;
};

export type AnswerOption = "yes" | "no" | "not_sure" | "partial" | "not_applicable";

export const ANSWER_LABELS: Record<AnswerOption, string> = {
  yes: "Yes",
  no: "No",
  not_sure: "Not Sure",
  partial: "Not Fully Implemented",
  not_applicable: "Not Applicable",
};

export type Question = {
  id: string;
  category: string;
  text: string;
  whyItMatters: string;
  weight: number;
  options: AnswerOption[];
  /** For questions where answering "yes" is the risky answer (e.g. "have you had an incident"). */
  inverse?: boolean;
};

export const QUESTIONS: Question[] = [
  {
    id: "mfa",
    category: "Identity & Access",
    text: "Do you require multi-factor authentication (MFA) for email and other critical business accounts?",
    whyItMatters:
      "MFA is the single highest-impact control against account takeover — most real-world breaches we see start with a compromised password that MFA would have stopped.",
    weight: 10,
    options: ["yes", "no", "not_sure"],
  },
  {
    id: "offboarding",
    category: "Identity & Access",
    text: "When an employee leaves the company, are their accounts disabled the same day?",
    whyItMatters:
      "Stale accounts from former employees are a common, overlooked way attackers — or disgruntled ex-staff — get back into your systems.",
    weight: 6,
    options: ["yes", "no", "partial", "not_sure"],
  },
  {
    id: "least_privilege",
    category: "Identity & Access",
    text: "Do employees only have access to the systems and data they actually need for their role (least privilege)?",
    whyItMatters:
      "Broad, unnecessary access means one compromised account can expose far more of your business than it should — least privilege limits how far any single breach can spread.",
    weight: 6,
    options: ["yes", "no", "partial", "not_sure"],
  },
  {
    id: "edr",
    category: "Endpoint & Threat Protection",
    text: "Do you have 24/7 monitored threat detection on your computers, beyond basic antivirus?",
    whyItMatters:
      "Traditional antivirus only catches known threats. Modern ransomware and credential theft require active monitoring that can catch and stop suspicious behavior in real time.",
    weight: 10,
    options: ["yes", "no", "not_sure"],
  },
  {
    id: "patching",
    category: "Endpoint & Threat Protection",
    text: "Are security updates and patches applied automatically across your devices?",
    whyItMatters:
      "Most breaches exploit known vulnerabilities that a patch already exists for. Delayed patching is one of the most common ways attackers get in.",
    weight: 7,
    options: ["yes", "no", "partial", "not_sure"],
  },
  {
    id: "device_encryption",
    category: "Endpoint & Threat Protection",
    text: "Are company laptops and mobile devices encrypted, so data is protected if a device is lost or stolen?",
    whyItMatters:
      "An unencrypted lost laptop can expose everything on it to whoever finds it. Encryption makes that data unreadable without the right credentials.",
    weight: 6,
    options: ["yes", "no", "not_sure"],
  },
  {
    id: "backups",
    category: "Backup & Recovery",
    text: "Do you have backups that are tested regularly and protected from ransomware (e.g. offline or immutable copies)?",
    whyItMatters:
      "A backup that's connected to your main network can be encrypted right along with everything else in a ransomware attack. Untested backups also frequently fail exactly when you need them.",
    weight: 10,
    options: ["yes", "no", "partial", "not_sure"],
  },
  {
    id: "recovery_time",
    category: "Backup & Recovery",
    text: "If your systems went down today, do you know how quickly you could be back up and running?",
    whyItMatters:
      "Without a defined recovery time, an outage can turn into days of lost revenue while you figure out a plan on the fly.",
    weight: 6,
    options: ["yes", "no", "not_sure"],
  },
  {
    id: "dr_plan",
    category: "Backup & Recovery",
    text: "Do you have a documented disaster recovery plan beyond backups — covering things like alternate work arrangements and who does what during an outage?",
    whyItMatters:
      "Backups get your data back. A disaster recovery plan gets your business back — without one, even a successful restore can mean days of confusion about how to actually resume operating.",
    weight: 5,
    options: ["yes", "no", "partial", "not_sure"],
  },
  {
    id: "training",
    category: "Email & Phishing Defense",
    text: "Have you or your employees completed security awareness or phishing training in the past 12 months?",
    whyItMatters:
      "Employees are your largest attack surface. Regular training measurably reduces how often people click on phishing attempts.",
    weight: 7,
    options: ["yes", "no", "partial", "not_sure"],
  },
  {
    id: "email_filtering",
    category: "Email & Phishing Defense",
    text: "Do you have advanced email filtering in place to catch phishing attempts and malicious attachments?",
    whyItMatters:
      "Most attacks still start with a malicious email. Advanced filtering catches what basic spam filters miss.",
    weight: 8,
    options: ["yes", "no", "not_sure"],
  },
  {
    id: "phishing_reporting",
    category: "Email & Phishing Defense",
    text: "Do employees have an easy way to report suspicious emails (like a \"Report Phishing\" button)?",
    whyItMatters:
      "Fast reporting turns your employees into an early warning system — the sooner a suspicious email is flagged, the sooner it can be blocked business-wide.",
    weight: 5,
    options: ["yes", "no", "not_sure"],
  },
  {
    id: "policies",
    category: "Compliance & Documentation",
    text: "Do you have written IT security policies in place (acceptable use, password policy, data handling)?",
    whyItMatters:
      "Documented policies are often the first thing auditors, cyber-insurance carriers, and regulators ask for, and they set clear expectations for your team.",
    weight: 5,
    options: ["yes", "no", "partial", "not_sure"],
  },
  {
    id: "compliance_assessment",
    category: "Compliance & Documentation",
    text: "If you handle sensitive data (health, financial, government), have you completed a compliance-specific risk assessment (HIPAA, CMMC, PCI-DSS)?",
    whyItMatters:
      "Compliance frameworks exist because sensitive data carries real regulatory and financial risk if mishandled — an assessment shows you exactly where you stand.",
    weight: 7,
    options: ["yes", "no", "partial", "not_sure", "not_applicable"],
  },
  {
    id: "incident_history",
    category: "Incident History & Preparedness",
    text: "Has your business experienced a security incident in the past 2 years (phishing click, malware, unauthorized access)?",
    whyItMatters:
      "Past incidents are the clearest predictor of future risk — if it's happened before, the same gap is often still there unless it's been directly addressed.",
    weight: 8,
    options: ["yes", "no", "not_sure"],
    inverse: true,
  },
  {
    id: "incident_response_plan",
    category: "Incident History & Preparedness",
    text: "Do you have a written incident response plan for what to do if you are breached?",
    whyItMatters:
      "In the first hour of a breach, confusion costs you time and money. A written plan means your team knows exactly who to call and what to do.",
    weight: 6,
    options: ["yes", "no", "partial", "not_sure"],
  },
  {
    id: "cyber_insurance",
    category: "Incident History & Preparedness",
    text: "Does your business carry a cyber liability insurance policy?",
    whyItMatters:
      "Cyber insurance can be the difference between a manageable incident and a business-ending one — and most carriers now require specific security controls to even qualify.",
    weight: 5,
    options: ["yes", "no", "not_sure"],
  },
  {
    id: "vendor_visibility",
    category: "Network & Vendor Risk",
    text: "Do you know exactly which outside vendors have access to your business systems or data?",
    whyItMatters:
      "Third-party vendors are a common entry point for attackers — you can't protect access you don't know exists.",
    weight: 5,
    options: ["yes", "no", "not_sure"],
  },
  {
    id: "wifi_segmentation",
    category: "Network & Vendor Risk",
    text: "Is your business Wi-Fi network separated from a guest or public network?",
    whyItMatters:
      "An unsegmented network means anyone on your guest Wi-Fi is one step away from your business-critical systems.",
    weight: 4,
    options: ["yes", "no", "not_sure"],
  },
  {
    id: "remote_access",
    category: "Network & Vendor Risk",
    text: "Do remote employees connect through a secure VPN or Zero Trust access solution, rather than exposing internal systems directly to the internet?",
    whyItMatters:
      "Directly exposed internal systems are one of the most common ways attackers find their way in — secure remote access closes that door.",
    weight: 7,
    options: ["yes", "no", "not_sure", "not_applicable"],
  },
];

export const CATEGORIES = [...new Set(QUESTIONS.map((q) => q.category))];

export const EMPLOYEE_COUNT_OPTIONS = ["1-9", "10-49", "50-199", "200+"] as const;
export type EmployeeCount = (typeof EMPLOYEE_COUNT_OPTIONS)[number];

export type RiskBand = "Strong Foundation" | "Moderate Risk" | "High Risk";
export type RecommendedTier = "Guard" | "Fortify" | "Command";

export const RISK_BAND_INFO: Record<RiskBand, { description: string; colorVar: string }> = {
  "Strong Foundation": {
    description:
      "You've got solid fundamentals in place. A few refinements could take you from good to great.",
    colorVar: "var(--color-success)",
  },
  "Moderate Risk": {
    description:
      "You have some real gaps that put your business at meaningful risk — nothing catastrophic yet, but worth fixing soon.",
    colorVar: "var(--color-primary)",
  },
  "High Risk": {
    description:
      "Your business has significant exposure right now. These are exactly the kinds of gaps that lead to real incidents.",
    colorVar: "var(--color-destructive)",
  },
};

export const TIER_INFO: Record<RecommendedTier, { blurb: string }> = {
  Guard: {
    blurb:
      "Guard is a low-touch fit for a small office that's already doing the basics right — foundational monitoring and security to lock in what's working.",
  },
  Fortify: {
    blurb:
      "Fortify adds security hardening, policy enforcement, and closer monitoring — the right level of coverage for most growing businesses.",
  },
  Command: {
    blurb:
      "Command brings full compliance alignment, vCISO guidance, and priority response — built for businesses carrying serious risk across the board right now.",
  },
};

export type Answers = Record<string, AnswerOption>;

function getMultiplier(option: AnswerOption, inverse?: boolean): number {
  if (option === "not_applicable") return 0;
  if (inverse) {
    switch (option) {
      case "yes":
        return 0;
      case "no":
        return 1;
      case "partial":
        return 0.5;
      case "not_sure":
        return 0.2;
      default:
        return 0;
    }
  }
  switch (option) {
    case "yes":
      return 1;
    case "partial":
      return 0.5;
    case "not_sure":
      return 0.2;
    case "no":
      return 0;
    default:
      return 0;
  }
}

export type AnswerStatus = "good" | "partial" | "bad" | "neutral";

export function getAnswerStatus(question: Question, answer: AnswerOption): AnswerStatus {
  if (!answer || answer === "not_applicable") return "neutral";
  const multiplier = getMultiplier(answer, question.inverse);
  if (multiplier >= 1) return "good";
  if (multiplier >= 0.5) return "partial";
  return "bad";
}

export type QuestionResult = {
  question: Question;
  answer: AnswerOption;
  pointsEarned: number;
  pointsPossible: number;
};

export type CategoryScore = {
  category: string;
  scorePercent: number;
};

export type QuizResult = {
  overallScorePercent: number;
  riskBand: RiskBand;
  recommendedTier: RecommendedTier;
  categoryScores: CategoryScore[];
  questionResults: QuestionResult[];
};

const SMALL_OFFICE_SIZES: EmployeeCount[] = ["1-9", "10-49"];

export function scoreQuiz(answers: Answers, employeeCount?: string): QuizResult {
  const questionResults: QuestionResult[] = QUESTIONS.map((question) => {
    const answer = answers[question.id];
    const isApplicable = answer !== "not_applicable";
    const multiplier = answer ? getMultiplier(answer, question.inverse) : 0;
    return {
      question,
      answer,
      pointsEarned: isApplicable ? question.weight * multiplier : 0,
      pointsPossible: isApplicable ? question.weight : 0,
    };
  });

  const totalEarned = questionResults.reduce((sum, r) => sum + r.pointsEarned, 0);
  const totalPossible = questionResults.reduce((sum, r) => sum + r.pointsPossible, 0);
  const overallScorePercent =
    totalPossible > 0 ? Math.round((totalEarned / totalPossible) * 100) : 0;

  const categoryScores: CategoryScore[] = CATEGORIES.map((category) => {
    const results = questionResults.filter((r) => r.question.category === category);
    const earned = results.reduce((sum, r) => sum + r.pointsEarned, 0);
    const possible = results.reduce((sum, r) => sum + r.pointsPossible, 0);
    return {
      category,
      scorePercent: possible > 0 ? Math.round((earned / possible) * 100) : 0,
    };
  });

  let riskBand: RiskBand;
  if (overallScorePercent >= 80) {
    riskBand = "Strong Foundation";
  } else if (overallScorePercent >= 30) {
    riskBand = "Moderate Risk";
  } else {
    riskBand = "High Risk";
  }

  // Fortify is the default recommendation for most businesses. Command is reserved
  // for businesses carrying serious risk across nearly every category, and Guard is
  // reserved for small, low-touch offices that are already doing almost everything right.
  const isSmallOffice = SMALL_OFFICE_SIZES.includes(employeeCount as EmployeeCount);
  let recommendedTier: RecommendedTier;
  if (overallScorePercent < 30) {
    recommendedTier = "Command";
  } else if (overallScorePercent >= 88 && isSmallOffice) {
    recommendedTier = "Guard";
  } else {
    recommendedTier = "Fortify";
  }

  return { overallScorePercent, riskBand, recommendedTier, categoryScores, questionResults };
}
