// app/api/privacy/accept/route.ts
import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const { email, action } = await req.json() // action: 'accepted' or 'declined'
    const ip = req.headers.get('x-forwarded-for') || 'unknown'
    const userAgent = req.headers.get('user-agent') || 'unknown'

    // Get or create user
    let [users]: any = await pool.execute('SELECT id FROM users WHERE email = ?', [email])
    let userId

    if (users.length === 0) {
      const [result]: any = await pool.execute(
        'INSERT INTO users (email, privacy_accepted, privacy_accepted_at) VALUES (?, ?, NOW())',
        [email, action === 'accepted' ? 1 : 0]
      )
      userId = result.insertId
    } else {
      userId = users[0].id
      await pool.execute(
        'UPDATE users SET privacy_accepted = ?, privacy_accepted_at = NOW() WHERE id = ?',
        [action === 'accepted' ? 1 : 0, userId]
      )
    }

    // Log consent
    await pool.execute(
      'INSERT INTO privacy_consent_logs (user_id, email, action, ip_address, user_agent) VALUES (?, ?, ?, ?, ?)',
      [userId, email, action, ip, userAgent]
    )

    if (action === 'declined') {
      return NextResponse.json({ success: true, redirect: '/auth/login', message: 'You have declined the privacy policy.' })
    }

    return NextResponse.json({
      success: true,
      needsProfile: true,
    })
  } catch (error) {
    console.error('Privacy accept error:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}