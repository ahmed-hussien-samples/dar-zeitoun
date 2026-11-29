import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/booking";

export const runtime = "nodejs";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(json);
  if (!parsed.success) {
    const fields = Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message]));
    return NextResponse.json({ ok: false, error: "validation", fields }, { status: 422 });
  }
  const b = parsed.data;

  const subject = `New booking request: ${b.date} ${b.time}, ${b.guests} guests`;
  const html = `
    <h2>New booking request</h2>
    <p><strong>${esc(b.name)}</strong> (${esc(b.email)}, ${esc(b.phone)})</p>
    <p>${esc(b.date)} at ${esc(b.time)} for ${b.guests} guests</p>
    ${b.notes ? `<p>Notes: ${esc(b.notes)}</p>` : ""}`;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Stub mode: no key configured, so log instead of sending.
    console.log("[booking:stub]", subject, { ...b, notes: b.notes ? "(provided)" : "" });
    return NextResponse.json({ ok: true, stub: true });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.BOOKING_FROM_EMAIL ?? "onboarding@resend.dev",
      to: [process.env.BOOKING_TO_EMAIL ?? ""],
      reply_to: b.email,
      subject,
      html,
    }),
  });

  if (!res.ok) {
    console.error("[booking] Resend error", res.status);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
