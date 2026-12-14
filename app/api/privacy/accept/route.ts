// app/api/privacy/accept/route.ts
import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const { email, action } = await req.json()
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown'
    const userAgent = req.headers.get('user-agent') || 'unknown'

    if (!email || !action) {
      return NextResponse.json(
        { success: false, message: 'Email and action are required.' },
        { status: 400 }
      )
    }

    console.log('📝 Privacy:', action, '→', email)

    if (action === 'declined') {
      const [existing]: any = await pool.execute('SELECT id FROM users WHERE email = ?', [email])
      if (existing.length > 0) {
        await pool.execute(
          'INSERT INTO privacy_consent_logs (user_id, email, action, ip_address, user_agent) VALUES (?, ?, ?, ?, ?)',
          [existing[0].id, email, 'declined', ip, userAgent]
        )
      }
      return NextResponse.json({
        success: true,
        redirect: '/auth/login',
        message: 'You have declined the privacy policy.',
      })
    }

    // Accepted
    const [existing]: any = await pool.execute('SELECT id FROM users WHERE email = ?', [email])
    let userId

    if (existing.length === 0) {
      const [result]: any = await pool.execute(
        'INSERT INTO users (email, privacy_accepted, privacy_accepted_at) VALUES (?, 1, NOW())',
        [email]
      )
      userId = result.insertId
    } else {
      userId = existing[0].id
      await pool.execute(
        'UPDATE users SET privacy_accepted = 1, privacy_accepted_at = NOW() WHERE id = ?',
        [userId]
      )
    }

    await pool.execute(
      'INSERT INTO privacy_consent_logs (user_id, email, action, ip_address, user_agent) VALUES (?, ?, ?, ?, ?)',
      [userId, email, 'accepted', ip, userAgent]
    )

    return NextResponse.json({ success: true, needsProfile: true })

  } catch (error: any) {
    console.error('❌ Privacy error:', error.message)
    return NextResponse.json(
      { success: false, message: 'Server error.' },
      { status: 500 }
    )
  }
}