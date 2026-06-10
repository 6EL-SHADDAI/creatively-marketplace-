'use client'
import { useState } from 'react'
import Link from 'next/link'
import { PlusCircle, Users, MapPin, Calendar, ChevronRight, Zap, TrendingUp, BarChart2 } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import { useBrandListings } from '@/context/BrandListingsContext'

const STATUS_STYLES = {
  active: { label: 'Active',  color: '#2EC090', bg: 'rgba(46,192,144,0.12)',  border: 'rgba(46,192,144,0.25)' },
  closed: { label: 'Closed',  color: '#4A4A47', bg: 'rgba(74,74,71,0.12)',    border: 'rgba(74,74,71,0.2)'   },
  draft:  { label: 'Draft',   color: '#BA7517', bg: 'rgba(186,117,23,0.12)',  border: 'rgba(186,117,23,0.25)' },
}

export default function BrandListingsPage() {
  const { listings } = useBrandListings()
  const [filter, setFilter] = useState<'all' | 'active' | 'closed'>('all')

  const filtered     = filter === 'all' ? listings : listings.filter(l => l.status === filter)
  const totalApplicants = listings.reduce((a, l) => a + l.applicants.length, 0)
  const totalBooked     = listings.reduce((a, l) => a + l.applicants.filter(ap => ap.status === 'booked').length, 0)
  const activeCount     = listings.filter(l => l.status === 'active').length

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 page-enter">

        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="section-eyebrow mb-1">Brand dashboard</p>
            <h1 className="text-2xl font-bold" style={{ color: '#F0EFE8' }}>My Listings</h1>
          </div>
          <Link href="/post-job" className="btn btn-primary btn-md">
            <PlusCircle size={15} /> Post a job
          </Link>
        </div>

        {/* ── PREMIUM SUMMARY CARD ── */}
        <div className="relative rounded-3xl overflow-hidden mb-6 p-5"
          style={{ background: 'linear-gradient(145deg,#0a1628,#0e1a2e)', border: '1px solid rgba(29,158,117,0.15)' }}>
          <div className="absolute top-0 right-0 w-56 h-56 pointer-events-none"
            style={{ background: 'radial-gradient(circle,rgba(29,158,117,0.12) 0%,transparent 70%)', filter: 'blur(40px)' }} />

          <div className="relative flex items-center gap-2 mb-5">
            <BarChart2 size={15} style={{ color: '#1D9E75' }} />
            <p className="text-xs font-semibold" style={{ color: '#1D9E75' }}>Overview</p>
          </div>

          <div className="relative grid grid-cols-3 gap-3">
            {[
              { label: 'Active listings', value: activeCount,     color: '#2EC090', Icon: Zap },
              { label: 'Total applicants', value: totalApplicants, color: '#A78BFA', Icon: Users },
              { label: 'Bookings made',   value: totalBooked,     color: '#BA7517', Icon: TrendingUp },
            ].map(s => (
              <div key={s.label} className="rounded-2xl p-4 text-center"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mx-auto mb-2"
                  style={{ background: s.color + '18' }}>
                  <s.Icon size={15} style={{ color: s.color }} />
                </div>
                <div className="text-2xl font-bold mb-0.5" style={{ color: s.color }}>{s.value}</div>
                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-5">
          {([
            { key: 'all',    label: `All (${listings.length})` },
            { key: 'active', label: `Active (${activeCount})` },
            { key: 'closed', label: `Closed (${listings.filter(l => l.status === 'closed').length})` },
          ] as const).map(f => (
            <button key={f.key} onClick={() => setFilter(f.key)}
              className="px-4 py-1.5 rounded-full text-xs font-medium border transition-all"
              style={filter === f.key
                ? { background: '#E8920D', color: '#fff', borderColor: 'transparent' }
                : { background: 'transparent', color: '#4A4A47', borderColor: 'rgba(255,255,255,0.07)' }}>
              {f.label}
            </button>
          ))}
        </div>

        {/* Listings */}
        {filtered.length === 0 ? (
          <div className="glass p-14 text-center">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.15)' }}>
              <Zap size={24} style={{ color: '#A78BFA' }} />
            </div>
            <p className="font-semibold mb-2" style={{ color: '#E8E7E0' }}>No listings yet</p>
            <p className="text-sm mb-6" style={{ color: '#4A4A47' }}>
              Post your first job and start receiving applications from creatives across South Africa.
            </p>
            <Link href="/post-job" className="btn btn-primary btn-md">
              <PlusCircle size={14} /> Post a job
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((listing, i) => {
              const st          = STATUS_STYLES[listing.status]
              const shortlisted = listing.applicants.filter(a => a.status === 'shortlisted').length
              const booked      = listing.applicants.filter(a => a.status === 'booked').length

              return (
                <Link key={listing.id} href={`/brand/applicants/${listing.id}`}
                  className="glass block hover:-translate-y-0.5 transition-all duration-200 stagger-item overflow-hidden"
                  style={{ animationDelay: `${i * 60}ms` }}>

                  {/* Status colour top line */}
                  <div className="h-px" style={{ background: `linear-gradient(90deg,transparent,${st.color},transparent)` }} />

                  <div className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1 min-w-0 pr-4">
                        <h3 className="text-sm font-semibold mb-1.5" style={{ color: '#F0EFE8' }}>{listing.title}</h3>
                        <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: '#4A4A47' }}>
                          <span className="flex items-center gap-1"><MapPin size={10} />{listing.location}</span>
                          <span className="flex items-center gap-1"><Calendar size={10} />{listing.date}</span>
                          <span className="font-semibold" style={{ color: '#636360' }}>{listing.rate}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                        <span className="text-xs font-medium px-2.5 py-1 rounded-full"
                          style={{ background: st.bg, color: st.color, border: `1px solid ${st.border}` }}>
                          {st.label}
                        </span>
                        <span className="text-xs" style={{ color: '#3A3A38' }}>{listing.postedAt}</span>
                      </div>
                    </div>

                    {/* Applicant bar */}
                    <div className="flex items-center justify-between pt-3"
                      style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                      <div className="flex items-center gap-4 text-xs">
                        <span className="flex items-center gap-1.5" style={{ color: '#A78BFA' }}>
                          <Users size={12} />
                          <strong>{listing.applicants.length}</strong>
                          <span style={{ color: '#4A4A47' }}>applicants</span>
                        </span>
                        {shortlisted > 0 && (
                          <span style={{ color: '#1D9E75' }}><strong>{shortlisted}</strong> shortlisted</span>
                        )}
                        {booked > 0 && (
                          <span style={{ color: '#2EC090' }}><strong>{booked}</strong> booked</span>
                        )}
                      </div>
                      <span className="flex items-center gap-1 text-xs" style={{ color: '#4A4A47' }}>
                        Review <ChevronRight size={13} />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </AppShell>
  )
}
