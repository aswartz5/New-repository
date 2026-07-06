import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const webhookUrl = process.env.GHL_ASSESSMENT_WEBHOOK_URL;

  // No webhook configured yet — log the submission so nothing is lost, and
  // return success so the UI flow isn't blocked. Set GHL_ASSESSMENT_WEBHOOK_URL
  // once the GHL inbound webhook is created and this starts delivering for real.
  if (!webhookUrl) {
    console.log("[assessment-submit] GHL_ASSESSMENT_WEBHOOK_URL not set. Payload:", payload);
    return NextResponse.json({ status: "logged", delivered: false });
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return NextResponse.json({ status: "ok", delivered: res.ok });
  } catch (error) {
    console.error("[assessment-submit] Failed to forward to GHL webhook:", error);
    return NextResponse.json({ status: "error", delivered: false }, { status: 502 });
  }
}
