'use client'
import { useState, useEffect } from 'react'
import { AIMatchResult } from '@/types'
import { MY_PROFILE } from '@/lib/data'
import { Job } from '@/types'

export function useAIMatch(job: Job | undefined) {
  const [result, setResult]   = useState<AIMatchResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState<string | null>(null)

  useEffect(() => {
    if (!job) return

    let cancelled = false
    setLoading(true)
    setError(null)

    const run = async () => {
      try {
        const res = await fetch('/api/ai/match', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jobTitle:       job.title,
            jobDescription: job.description,
            jobSkills:      job.skills,
            profileRole:    MY_PROFILE.role,
            profileSkills:  MY_PROFILE.skills,
            profileBio:     MY_PROFILE.bio,
          }),
        })

        if (!res.ok) throw new Error('Match service unavailable')
        const data = await res.json()
        if (cancelled) return

        setResult({
          jobId:      job.id,
          score:      data.score      ?? 0,
          reason:     data.reason     ?? '',
          highlights: data.highlights ?? [],
        })
      } catch (e) {
        if (!cancelled) setError('AI matching unavailable')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    run()
    return () => { cancelled = true }
  }, [job?.id])

  return { result, loading, error }
}
