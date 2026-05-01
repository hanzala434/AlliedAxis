import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const TO = process.env.CONTACT_EMAIL_TO ?? "AlliedAxis@test.com";

export async function POST(req: Request) {
  let body: { name?: string; email?: string; company?: string; message?: string };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const company = String(body.company ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }

  const html = `
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(company || "—")}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
  `;

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.warn("[contact] SMTP not configured. Would send to", TO, { name, email, company });
    if (process.env.NODE_ENV === "development") {
      return NextResponse.json({
        ok: true,
        dev: true,
        hint: "Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS to send real mail.",
      });
    }
    return NextResponse.json(
      { error: "Email delivery is not configured on this server." },
      { status: 503 },
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM ?? `AlliedAxis site <${user}>`,
      to: TO,
      replyTo: email,
      subject: `[AlliedAxis contact] ${name}${company ? ` — ${company}` : ""}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "—"}\n\n${message}`,
      html,
    });
  } catch (err) {
    console.error("[contact] sendMail", err);
    return NextResponse.json({ error: "Could not send email. Try again later." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
