'use client'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, MessageCircle, Star, MapPin, CheckCircle, XCircle, Users } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import { useBrandListings, ApplicantStatus } from '@/context/BrandListingsContext'
import Link from 'next/link'
import clsx from 'clsx'

const COLUMNS: { key: ApplicantStatus; label: string; color: string; bg: string }[] = [
  { key: 'applied',     label: 'Applied',     color: '#A78BFA', bg: 'rgba(124,58,237,0.08)' },
  { key: 'shortlisted', label: 'Shortlisted', color: '#1D9E75', bg: 'rgba(29,158,117,0.08)'  },
  { key: 'booked',      label: 'Booked',      color: '#2EC090', bg: 'rgba(46,192,144,0.08)'  },
  { key: 'declined',    label: 'Declined',    color: '#4A4A47', bg: 'rgba(74,74,71,0.08)'    },
]

export default function ApplicantsPage() {
  const params = useParams()
  const router = useRouter()
  const { listings, updateApplicantStatus } = useBrandListings()
  const listing = listings.find(l => l.id === params.jobId)

  if (!listing) return (
    <AppShell><div className="p-8 text-center" style={{ color: '#4A4A47' }}>Listing not found.</div></AppShell>
  )

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-6 page-enter">
        <button onClick={() => router.back()}
          className="flex items-center gap-2 text-sm mb-5 hover:text-white transition-colors"
          style={{ color: '#4A4A47' }}>
          <ArrowLeft size={15} /> Back to listings
        </button>

        {/* Header card */}
        <div className="glass p-5 mb-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="section-eyebrow mb-1">Applicant review</p>
              <h1 className="text-xl font-bold mb-1" style={{ color: '#F0EFE8' }}>{listing.title}</h1>
              <p className="text-sm" style={{ color: '#4A4A47' }}>
                {listing.location} · {listing.rate} ·{' '}
                <span style={{ color: '#A78BFA' }}>{listing.applicants.length} applicants</span>
              </p>
            </div>
            <Link href="/post-job" className="btn btn-outline btn-sm">+ Post similar</Link>
          </div>

          {/* Pipeline summary dots */}
          {listing.applicants.length > 0 && (
            <div className="flex gap-4 mt-4 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              {COLUMNS.map(col => {
                const count = listing.applicants.filter(a => a.status === col.key).length
                return (
                  <div key={col.key} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: count > 0 ? col.color : 'rgba(255,255,255,0.08)' }} />
                    <span className="text-xs" style={{ color: count > 0 ? col.color : '#3A3A38' }}>
                      <strong>{count}</strong> {col.label}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {listing.applicants.length === 0 ? (
          <div className="glass p-14 text-center">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.15)' }}>
              <Users size={24} style={{ color: '#A78BFA' }} />
            </div>
            <p className="font-semibold mb-2" style={{ color: '#E8E7E0' }}>No applicants yet</p>
            <p className="text-sm" style={{ color: '#4A4A47' }}>
              Applications will appear here as creatives apply to your listing.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop: 4-col kanban */}
            <div className="hidden md:grid grid-cols-4 gap-4">
              {COLUMNS.map(col => {
                const colApps = listing.applicants.filter(a => a.status === col.key)
                return (
                  <div key={col.key}>
                    <div className="flex items-center gap-2 mb-3 px-1">
                      <div className="w-2 h-2 rounded-full" style={{ background: col.color }} />
                      <span className="text-xs font-semibold" style={{ color: col.color }}>{col.label}</span>
                      <span className="text-xs ml-auto" style={{ color: '#3A3A38' }}>{colApps.length}</span>
                    </div>
                    <div className="space-y-3">
                      {colApps.length === 0 ? (
                        <div className="p-6 text-center rounded-2xl"
                          style={{ border: '1px dashed rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.01)' }}>
                          <p className="text-xs" style={{ color: '#2E2E2B' }}>None yet</p>
                        </div>
                      ) : colApps.map(applicant => (
                        <ApplicantCard key={applicant.id} applicant={applicant}
                          listingId={listing.id} currentStatus={col.key}
                          onStatusChange={updateApplicantStatus} />
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Mobile: list */}
            <div className="md:hidden space-y-3">
              {listing.applicants.map(applicant => (
                <ApplicantCard key={applicant.id} applicant={applicant}
                  listingId={listing.id} currentStatus={applicant.status}
                  onStatusChange={updateApplicantStatus} mobile />
              ))}
            </div>
          </>
        )}
      </div>
    </AppShell>
  )
}

function ApplicantCard({ applicant, listingId, currentStatus, onStatusChange, mobile = false }: {
  applicant: any; listingId: string; currentStatus: ApplicantStatus
  onStatusChange: (lid: string, aid: string, s: ApplicantStatus) => void; mobile?: boolean
}) {
  return (
    <div className="glass overflow-hidden">
      <div className="h-px" style={{ background: `linear-gradient(90deg,transparent,${applicant.color},transparent)` }} />
      <div className="p-4">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 text-white"
            style={{ background: `linear-gradient(135deg,${applicant.color},${applicant.color}88)`, boxShadow: `0 4px 12px ${applicant.color}30` }}>
            {applicant.initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold" style={{ color: '#E8E7E0' }}>{applicant.name}</p>
            <p className="text-xs font-medium" style={{ color: applicant.color }}>{applicant.role}</p>
            <div className="flex items-center gap-2 mt-0.5 text-xs" style={{ color: '#4A4A47' }}>
              <span className="flex items-center gap-1"><MapPin size={9} />{applicant.location}</span>
              <span className="flex items-center gap-1" style={{ color: '#BA7517' }}>
                <Star size={9} fill="currentColor" />{applicant.rating}
              </span>
            </div>
          </div>
          <span className="text-xs font-semibold flex-shrink-0" style={{ color: '#636360' }}>{applicant.dayRate}</span>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1 mb-3">
          {applicant.skills.slice(0, 3).map((s: string) => (
            <span key={s} className="chip-neutral" style={{ fontSize: '10px', padding: '1px 7px' }}>{s}</span>
          ))}
        </div>
        <p className="text-xs mb-3" style={{ color: '#3A3A38' }}>Applied {applicant.appliedAt}</p>

        {/* Actions */}
        <div className="flex gap-1.5">
          <Link href="/messages" className="btn btn-ghost btn-sm flex-1 justify-center" style={{ fontSize: '11px' }}>
            <MessageCircle size={12} /> Message
          </Link>
          {currentStatus !== 'shortlisted' && currentStatus !== 'booked' && (
            <button onClick={() => onStatusChange(listingId, applicant.id, 'shortlisted')}
              className="btn btn-sm flex-1 justify-center" style={{ background: 'rgba(29,158,117,0.12)', color: '#2EC090', border: '1px solid rgba(29,158,117,0.2)', fontSize: '11px' }}>
              <CheckCircle size={12} /> Shortlist
            </button>
          )}
          {currentStatus === 'shortlisted' && (
            <button onClick={() => onStatusChange(listingId, applicant.id, 'booked')}
              className="btn btn-sm flex-1 justify-center" style={{ background: 'rgba(46,192,144,0.12)', color: '#2EC090', border: '1px solid rgba(46,192,144,0.2)', fontSize: '11px' }}>
              ✓ Book
            </button>
          )}
          {currentStatus !== 'declined' && currentStatus !== 'booked' && (
            <button onClick={() => onStatusChange(listingId, applicant.id, 'declined')}
              className="btn btn-ghost btn-sm" style={{ color: '#4A4A47', padding: '8px 10px' }}>
              <XCircle size={13} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
