'use client'
import { Sparkles, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { AIMatchResult } from '@/types'

interface Props {
  result: AIMatchResult | null
  loading: boolean
  error: string | null
}

export default function AIMatchPanel({ result, loading, error }: Props) {
  return (
    <div className="glass p-4 mb-4">
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-lg flex items-center justify-center"
          style={{ background: 'var(--c-violet-bg)' }}>
          <Sparkles size={13} style={{ color: 'var(--c-violet-pale)' }} />
        </div>
        <span className="text-xs font-semibold" style={{ color: 'var(--c-violet-pale)', fontFamily: 'var(--font-sans)' }}>
          AI Profile Match
        </span>
        <span className="ml-auto text-xs px-2 py-0.5 rounded-full"
          style={{ background: 'rgba(255,255,255,0.04)', color: 'var(--ink-ghost)', fontFamily: 'var(--font-mono)' }}>
          Powered by HF
        </span>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center gap-2 py-2">
          <Loader2 size={14} className="animate-spin" style={{ color: 'var(--c-violet-light)' }} />
          <span className="text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
            Analysing your profile against this job…
          </span>
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div className="flex items-center gap-2 py-2">
          <AlertCircle size={14} style={{ color: 'var(--ink-muted)' }} />
          <span className="text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
            Match analysis unavailable right now
          </span>
        </div>
      )}

      {/* Result */}
      {result && !loading && (
        <div>
          {/* Score ring */}
          <div className="flex items-center gap-4 mb-3">
            <div className="relative w-14 h-14 flex-shrink-0">
              <svg viewBox="0 0 56 56" className="w-14 h-14 -rotate-90">
                <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
                <circle cx="28" cy="28" r="22" fill="none"
                  stroke={result.score >= 75 ? 'var(--c-teal-light)' : result.score >= 50 ? 'var(--c-amber)' : 'var(--c-urgent)'}
                  strokeWidth="4"
                  strokeDasharray={`${(result.score / 100) * 138} 138`}
                  strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600,
                  color: result.score >= 75 ? 'var(--c-teal-light)' : result.score >= 50 ? 'var(--c-amber)' : 'var(--c-urgent)' }}>
                  {result.score}
                </span>
              </div>
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold mb-1"
                style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-sans)' }}>
                {result.score >= 75 ? 'Strong match' : result.score >= 50 ? 'Partial match' : 'Low match'}
              </p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}>
                {result.reason}
              </p>
            </div>
          </div>

          {/* Skill highlights */}
          {result.highlights.length > 0 && (
            <div>
              <p className="text-xs mb-2" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
                Matching skills
              </p>
              <div className="flex flex-wrap gap-1.5">
                {result.highlights.map(h => (
                  <span key={h} className="flex items-center gap-1 chip-teal" style={{ fontSize: '10px' }}>
                    <CheckCircle size={9} />{h}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
