import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('Missing RESEND_API_KEY');
  }
  return new Resend(apiKey);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = String(body?.name ?? '').trim();
  const email = String(body?.email ?? '').trim();
  const message = String(body?.message ?? '').trim();

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Please complete all required fields.' }, { status: 400 });
  }

  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  try {
    const resend = getResendClient();
    const from = process.env.CONTACT_FROM_EMAIL || 'JGIX Contact Form <onboarding@resend.dev>';
    const to = process.env.CONTACT_TO_EMAIL || 'official.jgix@gmail.com';

    await resend.emails.send({
      from,
      to: [to],
      subject: `New Contact Form Submission from ${name}`,
      replyTo: email,
      html: `
        <h2>New inquiry from JGIX website</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong><br/>${message.replace(/\n/g, '<br/>')}</p>
      `,
    });

    return NextResponse.json({ message: 'Thank you! Your inquiry has been received. We will respond soon.' });
  } catch (error) {
    console.error('Failed to send email:', error);
    return NextResponse.json({ error: 'Unable to send message. Please try again later.' }, { status: 500 });
  }
}