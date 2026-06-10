import { NextRequest, NextResponse } from 'next/server'
import { classifyDiscipline } from '@/lib/huggingface'

export async function POST(req: NextRequest) {
  try {
    const body    = await req.json()
    const bio     = typeof body.bio === 'string' ? body.bio.slice(0, 500) : ''
    const skills  = Array.isArray(body.skills)
      ? (body.skills as unknown[]).filter((s): s is string => typeof s === 'string').slice(0, 15)
      : []
    if (!bio && skills.length === 0) return NextResponse.json({ discipline: 'Model' })
    const discipline = await classifyDiscipline(bio, skills)
    return NextResponse.json({ discipline })
  } catch (err) {
    console.error('[AI classify error]', err)
    return NextResponse.json({ discipline: 'Model' })
  }
}
