import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json();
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
    await resend.emails.send({
      // from: 'JGIX Contact Form <contact@jgix.global>', // Use after domain verification
      from: 'JGIX Contact Form <onboarding@resend.dev>', // Testing only - works instantly
      to: ['official.jgix@gmail.com'],
      subject: `New Contact Form Submission from ${name}`,
      replyTo: email,
      html: `
        <h2>New inquiry from JGIX website</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong><br/>${message.replace(/\n/g, '<br/>')}</p>
      `,
    });

    console.info('Contact email sent successfully:', { name, email });
    return NextResponse.json({ message: 'Thank you! Your inquiry has been received. We will respond soon.' });
  } catch (error) {
    console.error('Failed to send email:', error);
    return NextResponse.json({ error: 'Unable to send message. Please try again later.' }, { status: 500 });
  }
}