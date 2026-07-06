import { NextResponse } from "next/server";

const MIN_SUBMIT_MS = 3000;
const RECAPTCHA_MIN_SCORE = 0.5;

async function isRecaptchaOk(token: string | undefined): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return true; // Not configured yet — don't block on it.
  if (!token) return false;

  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
    });
    const data = await res.json();
    return data.success === true && (typeof data.score !== "number" || data.score >= RECAPTCHA_MIN_SCORE);
  } catch (error) {
    console.error("[assessment-submit] reCAPTCHA verification request failed:", error);
    return true; // Fail open so a Google outage doesn't block real visitors.
  }
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const security = payload.security as
    | { honeypot?: string; elapsedMs?: number; recaptchaToken?: string }
    | undefined;
  const { security: _security, ...forwardPayload } = payload;

  const heuristicBot =
    !!security?.honeypot || (typeof security?.elapsedMs === "number" && security.elapsedMs < MIN_SUBMIT_MS);
  const recaptchaOk = await isRecaptchaOk(security?.recaptchaToken);

  if (heuristicBot || !recaptchaOk) {
    console.warn("[assessment-submit] Rejected likely-bot submission:", {
      honeypot: security?.honeypot,
      elapsedMs: security?.elapsedMs,
      recaptchaOk,
    });
    // Return a normal-looking success response so bots don't learn they were
    // caught — the visitor's UI flow isn't affected, but nothing is forwarded.
    return NextResponse.json({ status: "ok", delivered: false });
  }

  const webhookUrl = process.env.GHL_ASSESSMENT_WEBHOOK_URL;

  // No webhook configured yet — log the submission so nothing is lost, and
  // return success so the UI flow isn't blocked. Set GHL_ASSESSMENT_WEBHOOK_URL
  // once the GHL inbound webhook is created and this starts delivering for real.
  if (!webhookUrl) {
    console.log("[assessment-submit] GHL_ASSESSMENT_WEBHOOK_URL not set. Payload:", forwardPayload);
    return NextResponse.json({ status: "logged", delivered: false });
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(forwardPayload),
    });
    return NextResponse.json({ status: "ok", delivered: res.ok });
  } catch (error) {
    console.error("[assessment-submit] Failed to forward to GHL webhook:", error);
    return NextResponse.json({ status: "error", delivered: false }, { status: 502 });
  }
}
