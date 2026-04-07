import { NextRequest, NextResponse } from 'next/server';
import type { ContactSubmission } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validation
    const errors: string[] = [];

    if (!body.name || typeof body.name !== 'string') {
      errors.push('Name is required');
    } else if (body.name.trim().length < 2 || body.name.trim().length > 100) {
      errors.push('Name must be between 2 and 100 characters');
    }

    if (!body.email || typeof body.email !== 'string') {
      errors.push('Email is required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      errors.push('Invalid email format');
    }

    if (body.company && typeof body.company === 'string') {
      if (body.company.length > 100) {
        errors.push('Company name must be less than 100 characters');
      }
    }

    if (!body.requirements || typeof body.requirements !== 'string') {
      errors.push('Requirements are required');
    } else if (
      body.requirements.trim().length < 10 ||
      body.requirements.trim().length > 5000
    ) {
      errors.push('Requirements must be between 10 and 5000 characters');
    }

    if (errors.length > 0) {
      return NextResponse.json(
        { success: false, errors },
        { status: 400 }
      );
    }

    // Create submission object
    const submission: ContactSubmission = {
      id: `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      company: body.company?.trim() || undefined,
      requirements: body.requirements.trim(),
      submittedAt: new Date().toISOString(),
      status: 'new',
    };

    // In a real application, you would:
    // 1. Save to database
    // 2. Send email notification
    // 3. Integrate with CRM
    // 4. Add to queue for processing

    // For now, just log it (in production, remove this)
    console.log('Contact form submission:', submission);

    // TODO: Integrate with email service
    // Example with nodemailer (requires configuration):
    // await sendEmail({
    //   to: process.env.EMAIL_TO,
    //   subject: `New contact from ${submission.name}`,
    //   body: submission.requirements,
    // });

    return NextResponse.json(
      {
        success: true,
        id: submission.id,
        message: 'Thank you for your inquiry. We will get back to you soon!',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error. Please try again later.',
      },
      { status: 500 }
    );
  }
}
