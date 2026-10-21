import { NextResponse } from "next/server"
import { Resend } from "resend"

type ContactPayload = {
  email?: string
  message?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  let data: ContactPayload
  try {
    data = await request.json()
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    )
  }

  const email = String(data.email || "").trim()
  const message = String(data.message || "").trim()

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Enter a valid email." }, { status: 400 })
  }

  if (message.length < 10) {
    return NextResponse.json(
      { error: "Message is too short." },
      { status: 400 }
    )
  }

  const resendApiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO || "iamanitinsharma@gmail.com"
  const isDev = process.env.NODE_ENV !== "production"

  if (!resendApiKey) {
    return NextResponse.json(
      {
        error: isDev
          ? "Email service is not configured: RESEND_API_KEY."
          : "Email service is not configured.",
      },
      { status: 500 }
    )
  }

  const resend = new Resend(resendApiKey)

  try {
    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [to],
      replyTo: email,
      subject: "New portfolio message",
      html: `<p><strong>From:</strong> ${email}</p><p>${message.replace(
        /\n/g,
        "<br />"
      )}</p>`,
      text: `From: ${email}\n\n${message}`,
    })
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("Contact email failed:", error)
    const detail =
      isDev && error instanceof Error ? ` ${error.message}` : ""
    return NextResponse.json(
      { error: `Failed to send message.${detail}` },
      { status: 500 }
    )
  }
}
