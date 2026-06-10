'use client'
import { useState } from 'react'
import { MessageCircle, ChevronRight, Clock, Eye, Star, CheckCircle, XCircle, TrendingUp } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import { useApplications, AppStatus } from '@/context/ApplicationsContext'
import Link from 'next/link'
import clsx from 'clsx'

const STATUS_CONFIG: Record<AppStatus, { label: string; color: string; bg: string; border: string; icon: React.ReactNode }> = {
  applied:     { label: 'Applied',     color: '#A78BFA', bg: 'rgba(124,58,237,0.1)',  border: 'rgba(124,58,237,0.2)',  icon: <Clock size={11}/>        },
  viewed:      { label: 'Viewed',      color: '#BA7517', bg: 'rgba(186,117,23,0.1)',   border: 'rgba(186,117,23,0.2)',   icon: <Eye size={11}/>          },
  shortlisted: { label: 'Shortlisted', color: '#1D9E75', bg: 'rgba(29,158,117,0.1)',   border: 'rgba(29,158,117,0.2)',   icon: <Star size={11}/>         },
  booked:      { label: 'Booked ✓',   color: '#2EC090', bg: 'rgba(46,192,144,0.1)',   border: 'rgba(46,192,144,0.2)',   icon: <CheckCircle size={11}/>  },
  declined:    { label: 'Declined',    color: '#4A4A47', bg: 'rgba(74,74,71,0.1)',     border: 'rgba(74,74,71,0.2)',     icon: <XCircle size={11}/>      },
}

const TABS: { key: 'all' | AppStatus; label: string }[] = [
  { key: 'all',         label: 'All' },
  { key: 'applied',     label: 'Applied' },
  { key: 'viewed',      label: 'Viewed' },
  { key: 'shortlisted', label: 'Shortlisted' },
  { key: 'booked',      label: 'Booked' },
]

export default function ApplicationsPage() {
  const { applications } = useApplications()
  const [filter, setFilter] = useState<'all' | AppStatus>('all')

  const filtered = filter === 'all' ? applications : applications.filter(a => a.status === filter)

  const counts = {
    all:         applications.length,
    applied:     applications.filter(a => a.status === 'applied').length,
    viewed:      applications.filter(a => a.status === 'viewed').length,
    shortlisted: applications.filter(a => a.status === 'shortlisted').length,
    booked:      applications.filter(a => a.status === 'booked').length,
  }

  const pipeline = [
    { label: 'Applied',     count: counts.applied,     color: '#A78BFA' },
    { label: 'Viewed',      count: counts.viewed,      color: '#BA7517' },
    { label: 'Shortlisted', count: counts.shortlisted, color: '#1D9E75' },
    { label: 'Booked',      count: counts.booked,      color: '#2EC090' },
  ]

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto px-4 md:px-6 py-6 page-enter">

        {/* Header */}
        <div className="mb-6">
          <p className="section-eyebrow mb-1">Your activity</p>
          <div className="flex items-end justify-between">
            <h1 className="text-2xl font-bold" style={{ color: '#F0EFE8' }}>Applications</h1>
            <span className="text-xs" style={{ color: '#3A3A38' }}>{applications.length} total</span>
          </div>
        </div>

        {/* ── PREMIUM PIPELINE CARD ── */}
        <div className="relative rounded-3xl overflow-hidden mb-5 p-5"
          style={{ background: 'linear-gradient(145deg,#0e0c1e,#12101e)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <div className="absolute top-0 right-0 w-48 h-48 pointer-events-none"
            style={{ background: 'radial-gradient(circle,rgba(124,58,237,0.12) 0%,transparent 70%)', filter: 'blur(30px)' }} />

          <div className="relative flex items-center gap-2 mb-4">
            <TrendingUp size={15} style={{ color: '#A78BFA' }} />
            <p className="text-xs font-semibold" style={{ color: '#A78BFA' }}>Application pipeline</p>
          </div>

          {/* Pipeline numbers */}
          <div className="relative grid grid-cols-4 gap-2 mb-4">
            {pipeline.map((p, i) => (
              <div key={p.label} className="text-center">
                <div className="text-2xl font-bold mb-0.5 transition-all"
                  style={{ color: p.count > 0 ? p.color : '#2E2E2B' }}>
                  {p.count}
                </div>
                <div className="text-xs" style={{ color: '#4A4A47' }}>{p.label}</div>
              </div>
            ))}
          </div>

          {/* Animated progress bar */}
          <div className="flex gap-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)' }}>
            {pipeline.map(p => (
              <div key={p.label} className="rounded-full transition-all duration-700"
                style={{
                  flex: p.count > 0 ? p.count : 0.1,
                  background: p.count > 0 ? p.color : 'transparent',
                  opacity: p.count > 0 ? 1 : 0,
                }} />
            ))}
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-5 pb-1">
          {TABS.map(tab => (
            <button key={tab.key} onClick={() => setFilter(tab.key)}
              className="whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-medium border transition-all flex-shrink-0"
              style={filter === tab.key
                ? { background: '#E8920D', color: '#fff', borderColor: 'transparent', boxShadow: '0 4px 12px rgba(245,166,35,0.3)' }
                : { background: 'transparent', color: '#4A4A47', borderColor: 'rgba(255,255,255,0.07)' }}>
              {tab.label}
              <span className="ml-1.5 opacity-60">({counts[tab.key] ?? 0})</span>
            </button>
          ))}
        </div>

        {/* Application cards */}
        {filtered.length === 0 ? (
          <div className="glass p-14 text-center">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.15)' }}>
              <TrendingUp size={22} style={{ color: '#A78BFA' }} />
            </div>
            <p className="font-semibold mb-2" style={{ color: '#E8E7E0' }}>
              {filter === 'all' ? 'No applications yet' : `No ${filter} applications`}
            </p>
            <p className="text-sm mb-6" style={{ color: '#4A4A47' }}>
              {filter === 'all'
                ? 'Browse jobs and start applying — your applications will appear here.'
                : `None of your applications are ${filter} right now.`}
            </p>
            <Link href="/jobs" className="btn btn-primary btn-md">Browse jobs</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((app, i) => {
              const st = STATUS_CONFIG[app.status]
              return (
                <div key={app.id}
                  className="glass stagger-item"
                  style={{ animationDelay: `${i * 50}ms` }}>
                  {/* Colour top line */}
                  <div className="h-px rounded-t-[18px]"
                    style={{ background: `linear-gradient(90deg,transparent,${app.brandColor},transparent)` }} />

                  <div className="p-4">
                    <div className="flex items-start gap-3 mb-3">
                      {/* Brand logo */}
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{ background: app.brandColor + '20', color: app.brandColor, border: `1px solid ${app.brandColor}25` }}>
                        {app.brandInitials}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="text-sm font-semibold leading-snug" style={{ color: '#E8E7E0' }}>
                            {app.jobTitle}
                          </h3>
                          {/* Status pill */}
                          <span className="flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0"
                            style={{ background: st.bg, color: st.color, border: `1px solid ${st.border}` }}>
                            {st.icon}{st.label}
                          </span>
                        </div>
                        <p className="text-xs mb-1.5" style={{ color: '#4A4A47' }}>
                          {app.brandName} · {app.location}
                        </p>
                        <div className="flex items-center gap-2 text-xs" style={{ color: '#3A3A38' }}>
                          <span className="px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.04)' }}>{app.category}</span>
                          <span className="font-medium" style={{ color: '#636360' }}>{app.rate}</span>
                          <span>· Applied {app.appliedAt}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                      <Link href="/messages"
                        className="btn btn-ghost btn-sm flex-1 justify-center"
                        style={{ fontSize: '12px' }}>
                        <MessageCircle size={13} /> Message brand
                      </Link>
                      <Link href={`/jobs/${app.jobId}`}
                        className="btn btn-ghost btn-sm flex items-center gap-1"
                        style={{ color: '#4A4A47', fontSize: '12px' }}>
                        View job <ChevronRight size={13} />
                      </Link>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {applications.length > 0 && (
          <p className="text-xs text-center mt-6" style={{ color: '#2E2E2B' }}>
            Tip — Keep your portfolio updated. Brands check it before shortlisting.
          </p>
        )}
      </div>
    </AppShell>
  )
}
