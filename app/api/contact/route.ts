import { NextResponse } from "next/server"

const TO_EMAIL = process.env.CONTACT_EMAIL || "info@AimAuramarketing.com"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, product, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      )
    }

    const subject = `New Strategy Request from ${name}`

    // Log contact form submission
    console.log("Contact Form Submission:", {
      name,
      email,
      product,
      message,
      timestamp: new Date().toISOString(),
    })

    // If Resend API key is configured, send email
    if (process.env.RESEND_API_KEY) {
      try {
        const { Resend } = await import("resend")
        const resend = new Resend(process.env.RESEND_API_KEY)

        const { error } = await resend.emails.send({
          from: "AimAura Contact Form <onboarding@resend.dev>",
          to: [TO_EMAIL],
          replyTo: email,
          subject,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #0a0a12; border-bottom: 2px solid #00c8c8; padding-bottom: 12px;">
                New Strategy Request
              </h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555; width: 120px;">Name:</td>
                  <td style="padding: 8px 0;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Email:</td>
                  <td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #555;">Product URL:</td>
                  <td style="padding: 8px 0;">${product ? `<a href="${product}">${product}</a>` : "Not provided"}</td>
                </tr>
              </table>
              <div style="margin-top: 20px; padding: 16px; background: #f5f5f5; border-radius: 8px;">
                <p style="font-weight: bold; color: #555; margin: 0 0 8px 0;">Message:</p>
                <p style="margin: 0; white-space: pre-wrap;">${message}</p>
              </div>
              <p style="margin-top: 24px; font-size: 12px; color: #999;">
                Sent from AimAura website contact form
              </p>
            </div>
          `,
        })

        if (error) {
          console.error("Resend error:", error)
          return NextResponse.json(
            { error: "Failed to send email. Please try again or email us directly." },
            { status: 500 }
          )
        }
      } catch (emailErr) {
        console.error("Email sending error:", emailErr)
        return NextResponse.json(
          { error: "Failed to send email. Please try again or email us directly." },
          { status: 500 }
        )
      }
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error("Contact form error:", err)
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    )
  }
}
