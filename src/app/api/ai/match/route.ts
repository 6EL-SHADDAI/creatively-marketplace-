import { NextRequest, NextResponse } from 'next/server'
import { matchJobToProfile } from '@/lib/huggingface'

function isValidString(v: unknown, maxLen = 500): v is string {
  return typeof v === 'string' && v.trim().length > 0 && v.length <= maxLen
}
function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every(i => typeof i === 'string') && v.length <= 20
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    if (!isValidString(body.jobTitle, 200) || !isValidString(body.jobDescription, 1000) ||
        !isStringArray(body.jobSkills) || !isValidString(body.profileRole, 100) ||
        !isStringArray(body.profileSkills) || !isValidString(body.profileBio, 500)) {
      return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 })
    }
    const result = await matchJobToProfile(
      body.jobTitle, body.jobDescription, body.jobSkills,
      body.profileRole, body.profileSkills, body.profileBio,
    )
    return NextResponse.json(result)
  } catch (err) {
    console.error('[AI match error]', err)
    return NextResponse.json({ error: 'AI service unavailable' }, { status: 503 })
  }
}
