import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { getSql } from '@/lib/db'
import { ADMIN_RECIPIENTS } from '@/lib/mail'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      fullName,
      dob,
      gender,
      category,
      mobile,
      email,
      address,
      district,
      state,
      sscMarks,
      hscStream,
      hscMarks,
      passedEnglish,
      parentName,
      parentContact,
      documents,
    } = body

    // Persist the registration first. If the database is unavailable we
    // still want the email to go out, so this failure doesn't abort the
    // request — it's only logged.
    try {
      const sql = getSql()
      await sql`
        INSERT INTO admission_registrations (
          full_name, dob, gender, category, mobile, email,
          address, district, state, ssc_marks, hsc_stream, hsc_marks,
          passed_english, parent_name, parent_contact, documents
        ) VALUES (
          ${fullName}, ${dob}, ${gender}, ${category}, ${mobile}, ${email || null},
          ${address}, ${district}, ${state}, ${sscMarks}, ${hscStream}, ${hscMarks},
          ${passedEnglish}, ${parentName}, ${parentContact}, ${documents || []}
        )
      `
    } catch (dbError) {
      console.error('Admission form: failed to store registration in database:', dbError)
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER || 'pranavnairop090@gmail.com',
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    const row = (label: string, value: string) =>
      `<p><strong>${label}:</strong> ${value || '—'}</p>`

    const mailOptions = {
      from: process.env.GMAIL_USER || 'pranavnairop090@gmail.com',
      to: ADMIN_RECIPIENTS,
      subject: `GNM Admission Registration 2026–27: ${fullName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #f0f0f0; padding-bottom: 10px;">
            New GNM Admission Registration (2026–27)
          </h2>

          <h3 style="color: #92400e;">Personal Information</h3>
          ${row('Full Name', fullName)}
          ${row('Date of Birth', dob)}
          ${row('Gender', gender)}
          ${row('Category', category)}
          ${row('Mobile Number (WhatsApp)', mobile)}
          ${row('Email', email)}

          <h3 style="color: #92400e;">Address Details</h3>
          ${row('Address', address)}
          ${row('District', district)}
          ${row('State', state)}

          <h3 style="color: #92400e;">Educational Qualifications</h3>
          ${row('SSC (10th) Total Marks', sscMarks)}
          ${row('HSC (12th) Stream', hscStream)}
          ${row('HSC (12th) Total Marks', hscMarks)}
          ${row('Passed English in HSC', passedEnglish)}

          <h3 style="color: #92400e;">Parent / Guardian Details</h3>
          ${row('Parent/Guardian Name', parentName)}
          ${row('Parent Contact Number', parentContact)}

          <h3 style="color: #92400e;">Available Documents</h3>
          <p>${Array.isArray(documents) && documents.length ? documents.join(', ') : '—'}</p>

          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0; color: #666; font-size: 12px;">
            <p>This registration was submitted via the school website's GNM Admission form.</p>
          </div>
        </div>
      `,
      replyTo: email || undefined,
    }

    await transporter.sendMail(mailOptions)

    return NextResponse.json({ message: 'Registration submitted successfully' }, { status: 200 })
  } catch (error) {
    console.error('Admission form error:', error)
    return NextResponse.json(
      { error: 'Failed to submit registration' },
      { status: 500 }
    )
  }
}
