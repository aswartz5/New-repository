import { NextResponse } from "next/server";

const MIN_SUBMIT_MS = 3000;

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const security = payload.security as { honeypot?: string; elapsedMs?: number } | undefined;
  const { security: _security, ...forwardPayload } = payload;

  const isBot =
    !!security?.honeypot || (typeof security?.elapsedMs === "number" && security.elapsedMs < MIN_SUBMIT_MS);

  if (isBot) {
    console.warn("[assessment-submit] Rejected likely-bot submission:", security);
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
