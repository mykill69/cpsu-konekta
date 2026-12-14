// app/api/user/create/route.ts
import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, firstName, lastName, middleName, department, position, employeeId, phoneNumber } = body

    console.log('💾 Saving profile for:', email)
    console.log('📋 Data:', { firstName, lastName, department })

    if (!email || !firstName || !lastName || !department) {
      return NextResponse.json(
        { success: false, message: 'First name, last name, and department are required.' },
        { status: 400 }
      )
    }

    // Check if user exists
    const [existing]: any = await pool.execute('SELECT id FROM users WHERE email = ?', [email])

    if (existing.length > 0) {
      // Update existing user
      await pool.execute(
        `UPDATE users SET 
          first_name = ?, last_name = ?, middle_name = ?, 
          department = ?, position = ?, employee_id = ?, 
          phone_number = ?, profile_complete = 1
        WHERE email = ?`,
        [firstName, lastName, middleName || null, department, position || null, employeeId || null, phoneNumber || null, email]
      )
      console.log('✅ Profile updated for:', email)
    } else {
      // Create new user
      await pool.execute(
        `INSERT INTO users (email, first_name, last_name, middle_name, department, position, employee_id, phone_number, profile_complete, privacy_accepted, privacy_accepted_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 1, NOW())`,
        [email, firstName, lastName, middleName || null, department, position || null, employeeId || null, phoneNumber || null]
      )
      console.log('🆕 User created with profile:', email)
    }

    return NextResponse.json({
      success: true,
      message: 'Profile saved successfully!',
    })

  } catch (error: any) {
    console.error('❌ Profile save error:', error.message)
    return NextResponse.json(
      { success: false, message: 'Server error: ' + error.message },
      { status: 500 }
    )
  }
}