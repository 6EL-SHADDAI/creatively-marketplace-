'use client'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, MapPin, Calendar, Clock, FileText, Shield, Star, Share2, Users } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import { JOBS, CATEGORY_META } from '@/lib/data'
import { useSavedJobs } from '@/hooks/useSavedJobs'
import { useAIMatch } from '@/hooks/useAIMatch'
import AnimatedBookmark from '@/components/ui/AnimatedBookmark'
import ApplyButton from '@/components/ui/ApplyButton'
import AIMatchPanel from '@/components/ui/AIMatchPanel'
import { useUser } from '@/context/UserContext'
import clsx from 'clsx'

export default function JobDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { isCreative } = useUser()
  const { toggleSave, isSaved } = useSavedJobs()
  const job = JOBS.find(j => j.id === Number(params.id))
  const { result: aiResult, loading: aiLoading, error: aiError } = useAIMatch(isCreative ? job : undefined)

  if (!job) return (
    <AppShell><div className="p-8 text-center" style={{ color: 'var(--ink-tertiary)' }}>Job not found.</div></AppShell>
  )

  const meta  = CATEGORY_META[job.category] || CATEGORY_META['All']
  const saved = isSaved(job.id)

  const urgencyConfig = job.urgencyLevel === 'urgent'
    ? { label: job.closingIn || 'Closes soon', color: 'var(--c-urgent)', bg: 'var(--c-urgent-bg)', border: 'rgba(230,53,53,0.25)' }
    : job.urgencyLevel === 'hot'
    ? { label: job.closingIn || 'Filling fast', color: 'var(--c-amber)', bg: 'var(--c-amber-bg)', border: 'rgba(186,117,23,0.25)' }
    : job.urgencyLevel === 'live'
    ? { label: job.postedAgo || 'Just posted', color: 'var(--c-live)',   bg: 'var(--c-teal-bg)',  border: 'rgba(46,192,144,0.25)' }
    : null

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 page-enter">
        <button onClick={() => router.back()}
          className="flex items-center gap-2 text-sm mb-6 hover:text-white transition-colors"
          style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
          <ArrowLeft size={15} /> Back to jobs
        </button>

        {/* ── HERO ── */}
        <div className="relative rounded-3xl overflow-hidden mb-4"
          style={{ background: 'linear-gradient(145deg,#0c0a1a,#10081e,#080c18)', border: '1px solid var(--surface-border)' }}>
          <div className="absolute top-0 right-0 w-72 h-72 pointer-events-none"
            style={{ background: `radial-gradient(circle,${meta.color}22 0%,transparent 70%)`, filter: 'blur(50px)' }} />
          <div className="absolute bottom-0 left-0 w-48 h-48 pointer-events-none"
            style={{ background: `radial-gradient(circle,${job.brandColor}15 0%,transparent 70%)`, filter: 'blur(40px)' }} />

          <div className="h-px" style={{ background: `linear-gradient(90deg,transparent,${meta.color},${job.brandColor},transparent)` }} />

          <div className="relative p-6">
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: job.brandColor+'18', color: job.brandColor, border: `1px solid ${job.brandColor}28`, boxShadow: `0 4px 20px ${job.brandColor}20`, fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                  {job.brandInitials}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-sm font-semibold" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-sans)' }}>{job.brandName}</span>
                    {job.isVerified && (
                      <span className="flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full"
                        style={{ background: 'rgba(29,158,117,0.12)', color: 'var(--c-teal-light)', border: '1px solid rgba(29,158,117,0.2)' }}>
                        <Shield size={9} /> Verified
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
                    <Star size={11} fill="#BA7517" style={{ color: '#BA7517' }} />
                    <span className="font-medium" style={{ color: 'var(--ink-secondary)', fontFamily: 'var(--font-mono)' }}>{job.brandRating}</span>
                    <span>· {job.brandBookings} bookings</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-white/5 transition-colors"
                  style={{ color: 'var(--ink-muted)' }}>
                  <Share2 size={15} />
                </button>
                <AnimatedBookmark saved={saved} onToggle={() => toggleSave(job.id)} />
              </div>
            </div>

            <h1 className="mb-2 tracking-tight" style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--ink-primary)' }}>
              {job.title}
            </h1>
            <p className="text-sm mb-4" style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}>
              {job.duration} · {job.isPaid ? 'Paid' : 'TFP'} · {job.location}
            </p>

            {/* Tags + urgency */}
            <div className="flex flex-wrap gap-2">
              <span className="chip" style={{ background: meta.color+'18', color: meta.color, border: `1px solid ${meta.color}28`, fontSize: '11px' }}>
                {meta.emoji} {job.category}
              </span>
              {job.isPaid     && <span className="chip-teal">Paid</span>}
              {job.isRemoteOk && <span className="chip-amber">Remote OK</span>}
              {urgencyConfig && (
                <span className="chip flex items-center gap-1.5"
                  style={{ background: urgencyConfig.bg, color: urgencyConfig.color, border: `1px solid ${urgencyConfig.border}`, fontFamily: 'var(--font-mono)', fontSize: '10px' }}>
                  <span className="w-1.5 h-1.5 rounded-full blink" style={{ background: urgencyConfig.color }} />
                  {urgencyConfig.label}
                </span>
              )}
              {job.applicantCount !== undefined && (
                <span className="chip flex items-center gap-1"
                  style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--ink-secondary)', border: '1px solid rgba(255,255,255,0.08)', fontFamily: 'var(--font-mono)', fontSize: '10px' }}>
                  <Users size={10} />{job.applicantCount} applied
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ── INFO GRID ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          {[
            { icon: Calendar, label: 'Date',         value: job.date },
            { icon: FileText, label: 'Rate',          value: job.rate },
            { icon: Clock,    label: 'Duration',      value: job.duration },
            { icon: MapPin,   label: 'Usage rights',  value: job.usageRights },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-2xl p-3.5"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--surface-border)' }}>
              <p className="text-xs mb-1.5 flex items-center gap-1.5" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
                <Icon size={11} />{label}
              </p>
              <p className="text-sm font-semibold leading-snug" style={{ color: 'var(--ink-primary)', fontFamily: label === 'Rate' ? 'var(--font-mono)' : 'var(--font-sans)' }}>
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* ── AI MATCH PANEL (creatives only) ── */}
        {isCreative && <AIMatchPanel result={aiResult} loading={aiLoading} error={aiError} />}

        {/* ── CONTENT ── */}
        <div className="space-y-3 mb-6">
          <div className="glass p-5">
            <h2 className="text-sm font-bold mb-3" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
              Looking for
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)', lineHeight: '1.75' }}>
              {job.requirements}
            </p>
          </div>
          <div className="glass p-5">
            <h2 className="text-sm font-bold mb-3" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
              About the shoot
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)', lineHeight: '1.75' }}>
              {job.description}
            </p>
          </div>
          <div className="glass p-5">
            <h2 className="text-sm font-bold mb-3" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
              Skills required
            </h2>
            <div className="flex flex-wrap gap-2">
              {job.skills.map(s => <span key={s} className="chip-purple">{s}</span>)}
            </div>
          </div>
        </div>

        {/* ── APPLY BAR ── */}
        <div className="flex gap-3">
          <button onClick={() => toggleSave(job.id)}
            className="btn btn-outline btn-lg flex items-center gap-2"
            style={saved ? { borderColor: 'rgba(245,166,35,0.3)', color: 'var(--c-amber)', background: 'var(--c-amber-bg)' } : {}}>
            <AnimatedBookmark saved={saved} onToggle={() => toggleSave(job.id)} />
            {saved ? 'Saved' : 'Save'}
          </button>
          <ApplyButton job={job} />
        </div>
      </div>
    </AppShell>
  )
}
