import { NextRequest, NextResponse } from 'next/server'
import { analyseBrief } from '@/lib/huggingface'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    if (typeof body.title !== 'string' || !body.title.trim()) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }
    const result = await analyseBrief(
      String(body.title).slice(0, 200),
      String(body.description || '').slice(0, 2000),
      String(body.requirements || '').slice(0, 1000),
      String(body.usageRights || '').slice(0, 100),
      String(body.budget || '').slice(0, 50),
    )
    return NextResponse.json(result)
  } catch (err) {
    console.error('[AI brief analysis error]', err)
    return NextResponse.json({ error: 'AI service unavailable' }, { status: 503 })
  }
}
