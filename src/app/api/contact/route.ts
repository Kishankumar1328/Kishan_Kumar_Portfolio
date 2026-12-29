import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { contactFormSchema } from '@/lib/validations';
import { buildGmailInquiryUrl } from '@/lib/utils';
import type { ContactApiResponse } from '@/types/portfolio';

export async function POST(request: Request) {
  let rawPayload: unknown;
  try {
    rawPayload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  const normalizedPayload =
    typeof rawPayload === 'object' && rawPayload !== null
      ? {
          services: [],
          otherService: '',
          ...(rawPayload as Record<string, unknown>),
        }
      : rawPayload;

  const parsed = contactFormSchema.safeParse(normalizedPayload);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || 'Validation failed.';
    return NextResponse.json(
      { ok: false, error: firstIssue },
      { status: 400 }
    );
  }

  const { name, email, services, otherService, message } = parsed.data;
  const gmailUrl = buildGmailInquiryUrl({
    name,
    email,
    services,
    otherService,
    message,
  });

  const resendApiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL || 'krss132005@gmail.com';
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || 'Portfolio Inquiry <onboarding@resend.dev>';

  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      const servicesList = services
        .map((s) =>
          s === 'Other'
            ? otherService?.trim()
              ? `Other: ${otherService.trim()}`
              : 'Other'
            : s
        )
        .join(', ');

      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [recipient],
        replyTo: email,
        subject: `Portfolio inquiry from ${name}`,
        text: [
          'NEW PROJECT INQUIRY',
          '--------------------',
          `NAME: ${name}`,
          `EMAIL: ${email}`,
          `SERVICES: ${servicesList || 'General Inquiry'}`,
          `MESSAGE: ${message}`,
        ].join('\n'),
      });

      if (!error) {
        const result: ContactApiResponse = {
          ok: true,
          mode: 'resend',
          message: 'Inquiry sent directly to krss132005@gmail.com.',
          gmailUrl,
        };
        return NextResponse.json(result, { status: 200 });
      }
    } catch {
      // Fall through cleanly to Gmail compose fallback if Resend fails
    }
  }

  const fallbackResult: ContactApiResponse = {
    ok: true,
    mode: 'gmail-fallback',
    message: 'Gmail inquiry draft prepared for krss132005@gmail.com.',
    gmailUrl,
  };
  return NextResponse.json(fallbackResult, { status: 200 });
}
