import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Server-side validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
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
        data: { name, email, subject: subject || "Portfolio Inquiry" },
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      { error: "Internal server error processing contact submission." },
      { status: 500 }
    );
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
