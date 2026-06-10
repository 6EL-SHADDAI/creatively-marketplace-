'use client'
import { Sparkles, Loader2, CheckCircle, AlertTriangle } from 'lucide-react'
import { AIBriefAnalysis } from '@/types'

interface Props {
  result: AIBriefAnalysis | null
  loading: boolean
  error: string | null
  onAnalyse: () => void
  hasContent: boolean
}

export default function AIBriefAnalyser({ result, loading, error, onAnalyse, hasContent }: Props) {
  return (
    <div className="rounded-2xl p-4"
      style={{ background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.15)' }}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Sparkles size={14} style={{ color: 'var(--c-violet-pale)' }} />
          <span className="text-xs font-semibold" style={{ color: 'var(--c-violet-pale)', fontFamily: 'var(--font-sans)' }}>
            AI Brief Analyser
          </span>
        </div>
        <button
          type="button"
          onClick={onAnalyse}
          disabled={loading || !hasContent}
          className="btn btn-sm"
          style={{
            background: 'var(--c-violet-bg)', color: 'var(--c-violet-pale)',
            border: '1px solid rgba(124,58,237,0.25)', fontFamily: 'var(--font-sans)',
            opacity: !hasContent ? 0.4 : 1,
          }}>
          {loading ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
          {loading ? 'Analysing…' : 'Analyse brief'}
        </button>
      </div>

      {!result && !loading && !error && (
        <p className="text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
          Fill in the description above, then click Analyse Brief to get AI feedback on your job post before publishing.
        </p>
      )}

      {loading && (
        <div className="flex items-center gap-2">
          <Loader2 size={13} className="animate-spin" style={{ color: 'var(--c-amber)' }} />
          <span className="text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
            Reviewing your brief for completeness and clarity…
          </span>
        </div>
      )}

      {error && !loading && (
        <p className="text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
          Analysis unavailable right now. You can still post.
        </p>
      )}

      {result && !loading && (
        <div className="space-y-3">
          {/* Score bars */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Clarity',      score: result.clarity },
              { label: 'Completeness', score: result.completeness },
            ].map(s => (
              <div key={s.label}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>{s.label}</span>
                  <span className="text-xs font-semibold" style={{ color: 'var(--ink-secondary)', fontFamily: 'var(--font-mono)' }}>
                    {s.score}%
                  </span>
                </div>
                <div className="h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${s.score}%`,
                      background: s.score >= 75
                        ? 'linear-gradient(90deg,var(--c-teal),var(--c-teal-light))'
                        : s.score >= 50
                        ? 'linear-gradient(90deg,var(--c-amber),var(--c-amber-light))'
                        : 'linear-gradient(90deg,var(--c-urgent),#ff6b6b)',
                    }} />
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}>
            {result.strengthSummary}
          </p>

          {/* Missing fields */}
          {result.missingFields.length > 0 && (
            <div>
              <p className="text-xs font-semibold mb-1.5 flex items-center gap-1"
                style={{ color: 'var(--c-amber)', fontFamily: 'var(--font-sans)' }}>
                <AlertTriangle size={11} /> Consider adding
              </p>
              <div className="flex flex-wrap gap-1.5">
                {result.missingFields.map(f => (
                  <span key={f} className="chip-amber" style={{ fontSize: '10px' }}>{f}</span>
                ))}
              </div>
            </div>
          )}

          {/* Suggestions */}
          {result.suggestions.length > 0 && (
            <div className="space-y-1">
              {result.suggestions.slice(0, 3).map((s, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle size={11} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--c-teal-light)' }} />
                  <span className="text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>{s}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
