'use client'
import Link from 'next/link'
import { MapPin, Calendar, Users } from 'lucide-react'
import { Job } from '@/types'
import { CATEGORY_META } from '@/lib/data'
import AnimatedBookmark from '@/components/ui/AnimatedBookmark'
import { useSavedJobs } from '@/hooks/useSavedJobs'
import clsx from 'clsx'

interface Props {
  job: Job
  view?: 'list' | 'grid'
  index?: number
}

export default function JobCard({ job, view = 'list', index = 0 }: Props) {
  const meta  = CATEGORY_META[job.category] || CATEGORY_META['All']
  const { toggleSave, isSaved } = useSavedJobs()
  const saved = isSaved(job.id)

  const urgencyConfig = job.urgencyLevel === 'urgent'
    ? { label: job.closingIn || 'Closes soon', cls: 'badge-urgent' }
    : job.urgencyLevel === 'hot'
    ? { label: job.closingIn || 'Filling fast', cls: 'badge-hot' }
    : job.urgencyLevel === 'live'
    ? { label: job.postedAgo || 'Just posted', cls: 'badge-live' }
    : null

  return (
    <Link href={`/jobs/${job.id}`} className="block stagger-item" style={{ animationDelay: `${index * 45}ms` }}>
      <div
        className={clsx('job-card group', view === 'grid' && 'h-full')}
        style={{
          '--card-accent': meta.color + '55',
          '--card-accent-hi': meta.color,
        } as React.CSSProperties}
      >
        {/* Header row */}
        <div className="flex items-start justify-between mb-3.5">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            {/* Brand logo */}
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-xs flex-shrink-0 font-bold"
              style={{
                background: job.brandColor + '14',
                color: job.brandColor,
                border: `1px solid ${job.brandColor}22`,
                fontFamily: 'var(--font-display)',
              }}
            >
              {job.brandInitials}
            </div>

            <div className="flex-1 min-w-0">
              <h3
                className="text-sm font-bold leading-snug line-clamp-2 transition-colors duration-150 group-hover:text-amber-300"
                style={{
                  color: 'var(--ink-primary)',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.025em',
                }}
              >
                {job.title}
              </h3>
              <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
                {job.brandName}
              </p>
            </div>
          </div>

          <AnimatedBookmark saved={saved} onToggle={() => toggleSave(job.id)} className="ml-2 flex-shrink-0" />
        </div>

        {/* Tags row */}
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          <span
            className="chip"
            style={{
              background: meta.color + '14',
              color: meta.color,
              border: `1px solid ${meta.color}25`,
              fontSize: '10px',
              padding: '2px 9px',
            }}
          >
            {meta.emoji} {job.category}
          </span>
          {job.isPaid     && <span className="chip-teal"   style={{ fontSize: '10px', padding: '2px 8px' }}>Paid</span>}
          {job.isRemoteOk && <span className="chip-amber"  style={{ fontSize: '10px', padding: '2px 8px' }}>Remote</span>}
          {urgencyConfig && (
            <span
              className={clsx('chip', urgencyConfig.cls, 'flex items-center gap-1')}
              style={{ fontSize: '10px', padding: '2px 9px', fontFamily: 'var(--font-mono)' }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full blink flex-shrink-0"
                style={{
                  background:
                    job.urgencyLevel === 'urgent' ? 'var(--c-urgent)'
                    : job.urgencyLevel === 'live' ? 'var(--c-live)'
                    : 'var(--c-amber)',
                }}
              />
              {urgencyConfig.label}
            </span>
          )}
        </div>

        {/* Meta row */}
        <div
          className="flex items-center gap-3 flex-wrap"
          style={{ color: 'var(--ink-muted)', fontSize: '11px', fontFamily: 'var(--font-sans)' }}
        >
          <span className="flex items-center gap-1"><MapPin size={10} />{job.location}</span>
          <span className="flex items-center gap-1"><Calendar size={10} />{job.date}</span>
          {job.applicantCount !== undefined && (
            <span className="flex items-center gap-1"><Users size={10} />{job.applicantCount} applied</span>
          )}
          <span
            className="ml-auto font-semibold"
            style={{ color: 'var(--c-amber)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}
          >
            {job.rate}
          </span>
        </div>

        {/* Posted ago */}
        {job.postedAgo && (
          <div className="mt-2 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
            <span
              className="text-xs"
              style={{ color: 'var(--ink-ghost)', fontFamily: 'var(--font-mono)' }}
            >
              {job.postedAgo}
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}
