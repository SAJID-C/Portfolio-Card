import { NextResponse } from "next/server";

// Limits for each field. Anything longer is refused.
const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 } as const;
const MAX_BODY_BYTES = 16 * 1024;

// Rate limit: at most 5 messages per address every 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function clientIp(request: Request): string {
  // Apache appends the real visitor address last; earlier entries can be faked by the sender.
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",").pop()!.trim();
  return request.headers.get("x-real-ip") || "unknown";
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  // Keep the map small: drop addresses with no recent activity.
  if (hits.size > 5000) {
    hits.forEach((times, key) => {
      if (!times.some((t) => now - t < WINDOW_MS)) hits.delete(key);
    });
  }
  return recent.length > MAX_PER_WINDOW;
}

// Only accept posts sent from this website's own pages.
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // some browsers omit it on same-origin posts
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

const clean = (value: unknown): string =>
  typeof value === "string" ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim() : "";

// Subjects go into an email header, so line breaks are never allowed there.
const oneLine = (value: string): string => value.replace(/[\r\n]+/g, " ");

export async function POST(request: Request) {
  try {
    if (!sameOrigin(request)) {
      return NextResponse.json({ error: "Request not allowed." }, { status: 403 });
    }

    if (!(request.headers.get("content-type") || "").includes("application/json")) {
      return NextResponse.json({ error: "Unsupported request." }, { status: 415 });
    }

    if (rateLimited(clientIp(request))) {
      return NextResponse.json(
        { error: "Too many messages. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Message is too long." }, { status: 413 });
    }

    let body: Record<string, unknown>;
    try {
      body = JSON.parse(raw);
    } catch {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    // Hidden trap field: real visitors never fill it. Pretend success so bots learn nothing.
    if (clean(body.website)) {
      return NextResponse.json({ success: true, message: "Your message has been received successfully." });
    }

    const name = oneLine(clean(body.name));
    const email = clean(body.email);
    const subject = oneLine(clean(body.subject));
    const message = clean(body.message);

    // Server-side validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (
      name.length > LIMITS.name ||
      email.length > LIMITS.email ||
      subject.length > LIMITS.subject ||
      message.length > LIMITS.message
    ) {
      return NextResponse.json({ error: "One of the fields is too long." }, { status: 400 });
    }

    // Email format validation
    const emailRegex = /^[^\s@<>()",;]+@[^\s@<>()",;]+\.[^\s@<>()",;]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const recipient = process.env.CONTACT_TO || "mdsajidchowdhury99@gmail.com";

    // If SMTP is configured, send the message for real.
    if (smtpHost && smtpUser && smtpPass) {
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.default.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const mailSubject = subject || "Portfolio Inquiry";
      const mailText = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${mailSubject}`,
        "",
        "Message:",
        message,
      ].join("\n");

      await transporter.sendMail({
        from: smtpUser,
        to: recipient,
        replyTo: email,
        subject: `[Portfolio] ${mailSubject}`,
        text: mailText,
        html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p>
<p><strong>Email:</strong> ${escapeHtml(email)}</p>
<p><strong>Subject:</strong> ${escapeHtml(mailSubject)}</p>
<hr />
<p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>`,
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been received successfully.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Contact route error:", err instanceof Error ? err.message : "unknown error");
    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}

// Every other method is refused.
export function GET() {
  return NextResponse.json({ error: "Method not allowed." }, { status: 405, headers: { Allow: "POST" } });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
