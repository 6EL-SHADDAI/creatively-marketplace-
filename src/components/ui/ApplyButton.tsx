'use client'
import { useState } from 'react'
import { useApplications } from '@/context/ApplicationsContext'
import { Job } from '@/types'

interface Props { job: Job }

export default function ApplyButton({ job }: Props) {
  const { applyToJob, hasApplied } = useApplications()
  const alreadyApplied = hasApplied(job.id)
  const [state, setState] = useState<'idle' | 'loading' | 'done'>(alreadyApplied ? 'done' : 'idle')

  const handleApply = () => {
    if (state !== 'idle') return
    setState('loading')
    setTimeout(() => {
      applyToJob(job.id, {
        jobId: job.id,
        jobTitle: job.title,
        brandName: job.brandName,
        brandInitials: job.brandInitials,
        brandColor: job.brandColor,
        location: job.location,
        rate: job.rate,
        category: job.category,
      })
      setState('done')
    }, 900)
  }

  return (
    <button
      onClick={handleApply}
      disabled={state === 'done'}
      className="btn btn-lg flex-1"
      style={state === 'done'
        ? { background: 'rgba(29,158,117,0.12)', border: '1px solid rgba(29,158,117,0.2)', color: '#2EC090', cursor: 'default' }
        : { background: 'linear-gradient(135deg, var(--c-amber), var(--c-amber-dim))', color: '#0a0a0f', fontWeight: '700', boxShadow: '0 4px 20px rgba(245,166,35,0.28)' }}>
      {state === 'loading' && (
        <span className="flex items-center gap-2">
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Submitting...
        </span>
      )}
      {state === 'done' && (
        <span className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8L6.5 11.5L13 5" stroke="#2EC090" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="check-draw" />
          </svg>
          Applied ✓
        </span>
      )}
      {state === 'idle' && 'Apply now'}
    </button>
  )
}
