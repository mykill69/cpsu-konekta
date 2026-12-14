// lib/email.ts
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'cpsukonekta@cpsu.edu.ph',
    pass: 'gustoikawlang123', // Your regular login password
  },
})

export async function sendOTPEmail(email: string, otp: string): Promise<boolean> {
  try {
    await transporter.sendMail({
      from: '"CPSU KonekTa" <cpsukonekta@cpsu.edu.ph>',
      to: email,
      subject: 'Your CPSU KonekTa OTP Code',
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 480px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.1);">
          <div style="background: linear-gradient(135deg, #166534, #1a3a1a); padding: 28px 24px; text-align: center;">
            <h1 style="color: #BBC433; margin: 0; font-size: 22px; font-weight: 700;">CPSU KonekTa</h1>
            <p style="color: rgba(255,255,255,0.7); margin: 4px 0 0; font-size: 12px;">One Login. All Systems.</p>
          </div>
          <div style="padding: 24px;">
            <p style="color: #1a2010; font-size: 14px; margin: 0 0 8px;">Hello,</p>
            <p style="color: #5a6048; font-size: 13px; margin: 0 0 20px;">Use the code below to sign in to your CPSU KonekTa account.</p>
            <div style="background: #f3f4e8; border-radius: 12px; padding: 20px; text-align: center; margin-bottom: 20px;">
              <span style="font-size: 32px; font-weight: 700; letter-spacing: 8px; color: #1a3a1a; font-family: 'Courier New', monospace;">${otp}</span>
            </div>
            <p style="color: #8a8f78; font-size: 11px; margin: 0 0 4px;">This code expires in 5 minutes.</p>
            <p style="color: #8a8f78; font-size: 11px; margin: 0;">If you didn't request this, please ignore this email.</p>
          </div>
          <div style="background: #f3f4e8; padding: 14px 24px; text-align: center;">
            <p style="color: #8a8f78; font-size: 10px; margin: 0;">Secured by CPSU UniGate SSO · v1.0.0</p>
          </div>
        </div>
      `,
    })
    return true
  } catch (error) {
    console.error('Email send error:', error)
    return false
  }
}