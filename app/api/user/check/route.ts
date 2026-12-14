// app/api/user/check/route.ts
import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 })
    }

    const [rows]: any = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    )

    if (rows.length === 0) {
      console.log('🆕 New user:', email)
      return NextResponse.json({
        exists: false,
        needsPrivacy: true,
        needsProfile: true,
      })
    }

    const user = rows[0]
    console.log('👤 Found user:', email)

    // ✅ Return BOTH snake_case AND camelCase so the form can read it
    return NextResponse.json({
      exists: true,
      user: {
        // Snake case (from DB)
        id: user.id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        middle_name: user.middle_name,
        department: user.department,
        position: user.position,
        employee_id: user.employee_id,
        phone_number: user.phone_number,
        // Camel case (for form)
        firstName: user.first_name,
        lastName: user.last_name,
        middleName: user.middle_name,
        phoneNumber: user.phone_number,
        employeeId: user.employee_id,
        profileComplete: user.profile_complete === 1,
        privacyAccepted: user.privacy_accepted === 1,
      },
      needsPrivacy: user.privacy_accepted !== 1,
      needsProfile: user.profile_complete !== 1,
    })

  } catch (error: any) {
    console.error('❌ Check user error:', error.message)
    return NextResponse.json(
      { error: 'Database error', needsPrivacy: true, needsProfile: true },
      { status: 500 }
    )
  }
}