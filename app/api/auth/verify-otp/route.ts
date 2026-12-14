import { NextRequest, NextResponse } from "next/server"
import { verifyOTP } from "@/lib/otp-store"
import { setSession } from "@/lib/session"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, otp } = body

    console.log("🔐 VERIFY:", { email, otp })

    if (!email || !otp) {
      return NextResponse.json(
        { success: false, message: "Email and OTP are required." },
        { status: 400 }
      )
    }

    const result = verifyOTP(email, otp)
    console.log("🔐 RESULT:", result)

    if (!result.valid) {
      return NextResponse.json(
        { success: false, message: result.message },
        { status: 401 }
      )
    }

    const res = NextResponse.json({
      success: true,
      message: "OTP verified!",
      token: "sso-token-" + Date.now(),
    })
    setSession(res, String(email))
    return res
  } catch (error) {
    console.error("❌ Error:", error)
    return NextResponse.json(
      { success: false, message: "Server error." },
      { status: 500 }
    )
  }
}
