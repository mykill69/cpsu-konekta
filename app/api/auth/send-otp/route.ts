// app/api/auth/send-otp/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { generateOTP, storeOTP, canRequestOTP } from '@/lib/otp-store'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    console.log('📧 SEND OTP REQUEST:', { email })

    // Validate email
    if (!email || !email.endsWith('@cpsu.edu.ph')) {
      return NextResponse.json(
        { success: false, message: 'Please use a valid @cpsu.edu.ph email.' },
        { status: 400 }
      )
    }

    // Check rate limit
    if (!canRequestOTP(email)) {
      return NextResponse.json(
        { success: false, message: 'Too many attempts. Please wait.' },
        { status: 429 }
      )
    }

    // Generate OTP
    const otp = generateOTP()
    storeOTP(email, otp)

    console.log('✅ OTP GENERATED:', otp, 'for', email)

    // Try to send email
    let emailSent = false
    const emailUser = process.env.EMAIL_USER || 'cpsukonekta@cpsu.edu.ph'
    const emailPass = process.env.EMAIL_PASSWORD || ''

    if (emailPass && emailPass !== 'xxxx xxxx xxxx xxxx') {
      try {
        // Method 1: Gmail with App Password (port 587)
        const transporter = nodemailer.createTransport({
          host: 'smtp.gmail.com',
          port: 587,
          secure: false,
          auth: {
            user: emailUser,
            pass: emailPass.replace(/\s/g, ''),
          },
        })

        await transporter.sendMail({
          from: `"CPSU KonekTa" <${emailUser}>`,
          to: email,
          subject: 'Your CPSU KonekTa OTP Code',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto;">
              <div style="background: #166534; padding: 24px; text-align: center; border-radius: 12px 12px 0 0;">
                <h2 style="color: #BBC433; margin: 0;">CPSU KonekTa</h2>
                <p style="color: rgba(255,255,255,0.7); font-size: 12px;">One Login. All Systems.</p>
              </div>
              <div style="padding: 24px; background: #fff; border: 1px solid #e0e0e0; border-radius: 0 0 12px 12px;">
                <p>Your verification code is:</p>
                <div style="background: #f3f4e8; padding: 16px; text-align: center; border-radius: 8px; margin: 12px 0;">
                  <span style="font-size: 28px; font-weight: 700; letter-spacing: 6px; color: #1a3a1a;">${otp}</span>
                </div>
                <p style="color: #888; font-size: 11px;">This code expires in 5 minutes.</p>
              </div>
            </div>
          `,
        })

        emailSent = true
        console.log('✅ Email sent successfully to', email)
      } catch (err: any) {
        console.log('⚠️ Method 1 failed:', err.message)

        try {
          // Method 2: Gmail with App Password (port 465 SSL)
          const transporter2 = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 465,
            secure: true,
            auth: {
              user: emailUser,
              pass: emailPass.replace(/\s/g, ''),
            },
          })

          await transporter2.sendMail({
            from: `"CPSU KonekTa" <${emailUser}>`,
            to: email,
            subject: 'Your CPSU KonekTa OTP Code',
            text: `Your OTP code is: ${otp}. Expires in 5 minutes.`,
          })

          emailSent = true
          console.log('✅ Email sent (Method 2) to', email)
        } catch (err2: any) {
          console.log('⚠️ Method 2 also failed:', err2.message)
        }
      }
    } else {
      console.log('⚠️ No valid email password configured')
    }

    return NextResponse.json({
      success: true,
      message: emailSent ? 'OTP sent to your email!' : 'OTP generated (check below)',
      devOtp: otp,
    })

  } catch (error) {
    console.error('❌ Send OTP error:', error)
    return NextResponse.json(
      { success: false, message: 'Server error.' },
      { status: 500 }
    )
  }
}