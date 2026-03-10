import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().min(2, "Subject must be at least 2 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, phone, subject, message } = parsed.data;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    // Owner notification email
    await transporter.sendMail({
      from: `"StudyGrind Contact Form" <${process.env.GMAIL_USER}>`,
      to: process.env.OWNER_EMAIL ?? "alex@studygrind.com",
      replyTo: email,
      subject: `New message from ${name} — ${subject}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head><meta charset="utf-8" /></head>
          <body style="font-family: system-ui, sans-serif; background: #FAF7F4; margin: 0; padding: 32px;">
            <div style="max-width: 560px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.06);">
              <div style="background: #C2855A; padding: 28px 32px;">
                <h1 style="margin: 0; font-size: 22px; font-weight: 700; color: #1C1917;">
                  New Contact Inquiry
                </h1>
                <p style="margin: 6px 0 0; font-size: 14px; color: rgba(28,25,23,0.7);">StudyGrind Tutoring</p>
              </div>
              <div style="padding: 32px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 13px; font-weight: 600; color: #6b7280; width: 100px;">Name</td>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 14px; color: #1C1917;">${name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 13px; font-weight: 600; color: #6b7280;">Email</td>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 14px; color: #1C1917;"><a href="mailto:${email}" style="color: #C2855A;">${email}</a></td>
                  </tr>
                  ${
                    phone
                      ? `<tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 13px; font-weight: 600; color: #6b7280;">Phone</td>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 14px; color: #1C1917;">${phone}</td>
                  </tr>`
                      : ""
                  }
                  <tr>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 13px; font-weight: 600; color: #6b7280;">Subject</td>
                    <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb; font-size: 14px; color: #1C1917;">${subject}</td>
                  </tr>
                </table>
                <div style="margin-top: 24px;">
                  <p style="font-size: 13px; font-weight: 600; color: #6b7280; margin: 0 0 8px;">Message</p>
                  <div style="background: #FAF7F4; border-radius: 8px; padding: 16px; font-size: 14px; color: #1C1917; line-height: 1.6;">${message.replace(/\n/g, "<br />")}</div>
                </div>
                <div style="margin-top: 28px;">
                  <a href="mailto:${email}" style="display: inline-block; background: #C2855A; color: #1C1917; font-weight: 700; font-size: 13px; padding: 12px 24px; border-radius: 8px; text-decoration: none;">Reply to ${name}</a>
                </div>
              </div>
              <div style="padding: 16px 32px; background: #f9f6f2; text-align: center; font-size: 12px; color: #9ca3af;">
                Sent via StudyGrind Tutoring contact form · studygrind.com
              </div>
            </div>
          </body>
        </html>
      `,
    });

    // Auto-reply to sender
    await transporter.sendMail({
      from: `"Alex — StudyGrind Tutoring" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: `Got your message, ${name} — I'll be in touch soon`,
      html: `
        <!DOCTYPE html>
        <html>
          <head><meta charset="utf-8" /></head>
          <body style="font-family: system-ui, sans-serif; background: #FAF7F4; margin: 0; padding: 32px;">
            <div style="max-width: 560px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.06);">
              <div style="background: #1C1917; padding: 28px 32px;">
                <h1 style="margin: 0; font-size: 22px; font-weight: 700; color: #F5E6D3;">StudyGrind Tutoring</h1>
                <p style="margin: 6px 0 0; font-size: 14px; color: rgba(245,230,211,0.6);">San Diego, CA</p>
              </div>
              <div style="padding: 32px;">
                <p style="font-size: 16px; color: #1C1917; margin: 0 0 16px;">Hey ${name},</p>
                <p style="font-size: 15px; color: #374151; line-height: 1.7; margin: 0 0 16px;">
                  Thanks for reaching out — I got your message and I'll get back to you within 24 hours.
                </p>
                <p style="font-size: 15px; color: #374151; line-height: 1.7; margin: 0 0 24px;">
                  If you want to skip the wait and lock in a time right now, you can book your free first session directly:
                </p>
                <a href="https://calendly.com/alexchen-studygrind" style="display: inline-block; background: #C2855A; color: #1C1917; font-weight: 700; font-size: 14px; padding: 14px 28px; border-radius: 8px; text-decoration: none;">Book My Free Session</a>
                <p style="font-size: 14px; color: #6b7280; margin: 28px 0 0; line-height: 1.7;">
                  Talk soon,<br />
                  <strong style="color: #1C1917;">Alex</strong><br />
                  StudyGrind Tutoring<br />
                  <a href="mailto:alex@studygrind.com" style="color: #C2855A;">alex@studygrind.com</a>
                </p>
              </div>
              <div style="padding: 16px 32px; background: #f9f6f2; text-align: center; font-size: 12px; color: #9ca3af;">
                StudyGrind Tutoring · San Diego, CA · <a href="https://studygrind.com" style="color: #C2855A;">studygrind.com</a>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
