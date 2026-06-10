'use client'
import { useState } from 'react'
import { AIBriefAnalysis } from '@/types'

export function useAIBrief() {
  const [result, setResult]   = useState<AIBriefAnalysis | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState<string | null>(null)

  const analyse = async (fields: {
    title: string; description: string; requirements: string; usageRights: string; budget: string
  }) => {
    if (!fields.title.trim() || !fields.description.trim()) return
    setLoading(true); setError(null); setResult(null)

    try {
      const res = await fetch('/api/ai/analyse-brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setResult(data)
    } catch {
      setError('Brief analysis unavailable')
    } finally {
      setLoading(false)
    }
  }

  return { result, loading, error, analyse }
}
