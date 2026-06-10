'use client'
import { useState } from 'react'
import {
  Star, Edit3, Plus, Instagram, ExternalLink,
  Bookmark, Bell, FileText, LayoutDashboard,
  MapPin, TrendingUp, Award, Camera
} from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import { MY_PROFILE } from '@/lib/data'
import Link from 'next/link'
import { useUser } from '@/context/UserContext'
import { useApplications } from '@/context/ApplicationsContext'
import { useBrandListings } from '@/context/BrandListingsContext'

const PORTFOLIO_COLORS = [
  { bg: '#120d20', accent: '#A78BFA' },
  { bg: '#0f2e1e', accent: '#1D9E75' },
  { bg: '#2d1020', accent: '#C44B97' },
  { bg: '#2d1f05', accent: '#BA7517' },
  { bg: '#1a1a2e', accent: '#E8920D' },
  { bg: '#1a1208', accent: '#D85A30' },
]

const REVIEWS = [
  { brand: 'Threads & Fabric Co.', initials: 'TF', color: '#A78BFA', rating: 5, text: 'Incredibly professional. Lerato nailed every look — highly recommend.', job: 'Winter Campaign', date: 'May 2025' },
  { brand: 'Glow Republic SA',     initials: 'GR', color: '#E8920D', rating: 5, text: 'Super easy to work with, great energy on set. Will book again.', job: 'UGC Campaign',    date: 'Apr 2025' },
  { brand: 'SAFW Official',        initials: 'SF', color: '#C44B97', rating: 5, text: 'Runway presence was exceptional. One of the best we\'ve worked with.', job: 'Fashion Week',  date: 'Mar 2025' },
]

export default function ProfilePage() {
  const { isCreative, userLocation } = useUser()
  const { applications }             = useApplications()
  const { listings }                 = useBrandListings()

  const [bio, setBio]             = useState(MY_PROFILE.bio)
  const [editingBio, setEditingBio] = useState(false)
  const [draftBio, setDraftBio]   = useState(bio)
  const [activeTab, setActiveTab] = useState<'portfolio' | 'reviews' | 'skills'>('portfolio')

  // Safe computed values
  const shortlistedCount = applications.filter(a => a.status === 'shortlisted').length
  const bookedCount      = applications.filter(a => a.status === 'booked').length
  const activeApps       = applications.filter(a => a.status !== 'declined').length
  const activeListings   = listings.filter(l => l.status === 'active').length
  const totalApplicants  = listings.reduce((sum, l) => sum + l.applicants.length, 0)
  const totalBooked      = listings.reduce((sum, l) => sum + l.applicants.filter(a => a.status === 'booked').length, 0)

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 page-enter">

        {/* ── MAGAZINE HERO ── */}
        <div className="relative rounded-3xl overflow-hidden mb-4"
          style={{ background: 'linear-gradient(145deg, #0e0c1e 0%, #1a0e2e 40%, #0a1628 100%)', border: '1px solid rgba(255,255,255,0.07)' }}>

          {/* Decorative glow orbs */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)', filter: 'blur(40px)' }} />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(196,75,151,0.15) 0%, transparent 70%)', filter: 'blur(30px)' }} />

          {/* Top bar */}
          <div className="relative flex items-center justify-between px-6 pt-6 pb-0">
            <span className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: 'rgba(255,255,255,0.25)', letterSpacing: '0.15em' }}>
              {isCreative ? 'Creative Portfolio' : 'Brand Profile'}
            </span>
            <Link href="/profile/edit"
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-all hover:bg-white/10"
              style={{ color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <Edit3 size={11} /> Edit profile
            </Link>
          </div>

          {/* Main profile content */}
          <div className="relative px-6 pt-6 pb-6">
            <div className="flex items-end gap-5 mb-6">
              {/* Large avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-white text-3xl font-bold"
                  style={{
                    background: 'linear-gradient(135deg,#C4B5FD 0%,#E8920D 50%,#C44B97 100%)',
                    boxShadow: '0 12px 40px rgba(245,166,35,0.4), 0 0 0 1px rgba(255,255,255,0.1)',
                  }}>
                  {MY_PROFILE.initials}
                </div>
                {/* Availability ring */}
                <div className="absolute -bottom-1.5 -right-1.5 flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
                  style={{ background: 'rgba(46,192,144,0.15)', border: '1px solid rgba(46,192,144,0.3)', color: '#2EC090' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                  Open
                </div>
              </div>

              {/* Name block */}
              <div className="flex-1 min-w-0 pb-1">
                <h1 className="text-2xl font-bold mb-1 tracking-tight" style={{ color: '#F0EFE8' }}>
                  {MY_PROFILE.name}
                </h1>
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <span className="text-sm font-medium" style={{ color: '#C4B5FD' }}>{MY_PROFILE.role}</span>
                  <span style={{ color: 'rgba(255,255,255,0.15)' }}>·</span>
                  <span className="flex items-center gap-1 text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
                    <MapPin size={10} />{userLocation}
                  </span>
                </div>
                {MY_PROFILE.instagram && (
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
                    <Instagram size={10} />{MY_PROFILE.instagram}
                  </div>
                )}
              </div>
            </div>

            {/* Category tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {MY_PROFILE.categories.map(c => (
                <span key={c}
                  className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{ background: 'rgba(124,58,237,0.15)', color: '#C4B5FD', border: '1px solid rgba(124,58,237,0.25)' }}>
                  {c}
                </span>
              ))}
            </div>

            {/* ── STATS ROW ── 3 clear blocks, no .map() returning JSX ── */}
            <div className="grid grid-cols-3 gap-3">

              {/* Stat 0 */}
              <div className="rounded-2xl p-4 text-center"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="text-2xl font-bold mb-0.5" style={{ color: '#F0EFE8' }}>
                  {isCreative ? MY_PROFILE.bookings : activeListings}
                </div>
                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  {isCreative ? 'Bookings' : 'Active jobs'}
                </div>
              </div>

              {/* Stat 1 */}
              <div className="rounded-2xl p-4 text-center"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                {isCreative ? (
                  <div className="text-2xl font-bold mb-0.5 flex items-center justify-center gap-1" style={{ color: '#F0EFE8' }}>
                    <Star size={16} fill="#BA7517" style={{ color: '#BA7517' }} />
                    {MY_PROFILE.rating}
                  </div>
                ) : (
                  <div className="text-2xl font-bold mb-0.5" style={{ color: '#F0EFE8' }}>{totalApplicants}</div>
                )}
                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  {isCreative ? 'Rating' : 'Applicants'}
                </div>
              </div>

              {/* Stat 2 */}
              <div className="rounded-2xl p-4 text-center"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="text-2xl font-bold mb-0.5" style={{ color: '#F0EFE8' }}>
                  {isCreative ? MY_PROFILE.dayRate : String(totalBooked)}
                </div>
                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
                  {isCreative ? 'Day rate' : 'Bookings made'}
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ── QUICK ACTIONS ── */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {(isCreative ? [
            { label: 'Applications',  href: '/applications',  Icon: FileText,        color: '#A78BFA', badge: shortlistedCount },
            { label: 'Saved Jobs',    href: '/saved',          Icon: Bookmark,        color: '#C44B97', badge: 0 },
            { label: 'Notifications', href: '/notifications',  Icon: Bell,            color: '#BA7517', badge: 3 },
          ] : [
            { label: 'My Listings',   href: '/brand/listings', Icon: LayoutDashboard, color: '#1D9E75', badge: activeListings },
            { label: 'Post a Job',    href: '/post-job',        Icon: Plus,            color: '#A78BFA', badge: 0 },
            { label: 'Notifications', href: '/notifications',   Icon: Bell,            color: '#BA7517', badge: 2 },
          ]).map(item => (
            <Link key={item.href} href={item.href}
              className="relative glass p-4 flex flex-col items-center gap-2 text-center hover:-translate-y-1 transition-all duration-200 group">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 duration-200"
                style={{ background: item.color + '18', border: `1px solid ${item.color}25` }}>
                <item.Icon size={17} style={{ color: item.color }} />
              </div>
              <span className="text-xs font-medium" style={{ color: '#636360' }}>{item.label}</span>
              {item.badge > 0 && (
                <span className="absolute top-2.5 right-2.5 w-4 h-4 text-white rounded-full flex items-center justify-center font-bold"
                  style={{ background: 'linear-gradient(135deg,#F5A623,#E8920D)', fontSize: '9px' }}>
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </div>

        {/* ── APPLICATION PIPELINE STRIP (creatives only) ── */}
        {isCreative && activeApps > 0 && (
          <Link href="/applications"
            className="glass p-4 mb-4 flex items-center gap-4 hover:-translate-y-0.5 transition-transform duration-200 block group">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform"
              style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.2)' }}>
              <TrendingUp size={17} style={{ color: '#A78BFA' }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold mb-0.5" style={{ color: '#E8E7E0' }}>
                {activeApps} active applications
              </p>
              <p className="text-xs" style={{ color: '#4A4A47' }}>
                {shortlistedCount > 0 ? `${shortlistedCount} shortlisted` : ''}
                {shortlistedCount > 0 && bookedCount > 0 ? ' · ' : ''}
                {bookedCount > 0 ? `${bookedCount} booked` : ''}
                {shortlistedCount === 0 && bookedCount === 0 ? 'Track your pipeline →' : ''}
              </p>
            </div>
            {/* Mini pipeline dots */}
            <div className="flex items-center gap-1.5 flex-shrink-0">
              {[
                { count: applications.filter(a => a.status === 'applied').length,     color: '#A78BFA' },
                { count: applications.filter(a => a.status === 'viewed').length,      color: '#BA7517' },
                { count: shortlistedCount,                                             color: '#1D9E75' },
                { count: bookedCount,                                                  color: '#2EC090' },
              ].map((dot, i) => (
                <div key={i} className="w-2 h-2 rounded-full"
                  style={{ background: dot.count > 0 ? dot.color : 'rgba(255,255,255,0.08)' }} />
              ))}
            </div>
          </Link>
        )}

        {/* ── BIO ── */}
        <div className="glass p-5 mb-3">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold" style={{ color: '#E8E7E0' }}>About</h2>
            <button onClick={() => { setDraftBio(bio); setEditingBio(!editingBio) }}
              className="text-xs px-3 py-1 rounded-lg transition-all hover:bg-white/5"
              style={{ color: '#4A4A47', border: '1px solid rgba(255,255,255,0.07)' }}>
              {editingBio ? 'Cancel' : 'Edit'}
            </button>
          </div>
          {editingBio ? (
            <div>
              <textarea value={draftBio} onChange={e => setDraftBio(e.target.value)}
                className="input min-h-[90px] resize-none text-sm mb-3" rows={4} />
              <div className="flex gap-2">
                <button onClick={() => { setBio(draftBio); setEditingBio(false) }} className="btn btn-primary btn-sm">Save</button>
                <button onClick={() => setEditingBio(false)} className="btn btn-outline btn-sm">Cancel</button>
              </div>
            </div>
          ) : (
            <p className="text-sm leading-relaxed" style={{ color: '#636360', lineHeight: '1.75' }}>{bio}</p>
          )}
        </div>

        {/* ── TABBED CONTENT (portfolio / reviews / skills) ── */}
        {isCreative && (
          <div className="glass overflow-hidden mb-3">
            {/* Tab bar */}
            <div className="flex" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              {([
                { key: 'portfolio', label: 'Portfolio', icon: Camera },
                { key: 'reviews',   label: 'Reviews',   icon: Award },
                { key: 'skills',    label: 'Skills',    icon: Star },
              ] as const).map(tab => (
                <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 text-xs font-medium transition-all"
                  style={activeTab === tab.key
                    ? { color: '#C4B5FD', borderBottom: '2px solid var(--c-amber)' }
                    : { color: '#4A4A47', borderBottom: '2px solid transparent' }}>
                  <tab.icon size={13} />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Portfolio grid */}
            {activeTab === 'portfolio' && (
              <div className="p-5">
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {PORTFOLIO_COLORS.map((item, i) => (
                    <div key={i}
                      className="aspect-square rounded-xl cursor-pointer hover:opacity-75 transition-all duration-200 hover:scale-95 flex items-center justify-center relative overflow-hidden"
                      style={{ background: item.bg, border: `1px solid ${item.accent}20` }}>
                      {/* Subtle inner highlight */}
                      <div className="absolute inset-0 opacity-20"
                        style={{ background: `radial-gradient(circle at 30% 30%, ${item.accent} 0%, transparent 60%)` }} />
                      {i === 5 && (
                        <div className="relative z-10 text-center">
                          <span className="text-lg font-bold block" style={{ color: item.accent }}>+12</span>
                          <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>more</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <button className="btn btn-outline btn-sm w-full">
                  <Plus size={13} /> Add work to portfolio
                </button>
              </div>
            )}

            {/* Reviews */}
            {activeTab === 'reviews' && (
              <div className="p-5 space-y-3">
                {REVIEWS.map((r, i) => (
                  <div key={i} className="rounded-2xl p-4"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{ background: r.color + '20', color: r.color }}>
                        {r.initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-xs font-semibold" style={{ color: '#E8E7E0' }}>{r.brand}</span>
                          <span className="text-xs" style={{ color: '#3A3A38' }}>{r.date}</span>
                        </div>
                        <div className="flex items-center gap-0.5 mb-2">
                          {Array.from({ length: r.rating }).map((_, si) => (
                            <Star key={si} size={10} fill="#BA7517" style={{ color: '#BA7517' }} />
                          ))}
                        </div>
                        <p className="text-xs leading-relaxed italic" style={{ color: '#636360' }}>"{r.text}"</p>
                        <p className="text-xs mt-1" style={{ color: '#3A3A38' }}>Job: {r.job}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Skills */}
            {activeTab === 'skills' && (
              <div className="p-5">
                <div className="flex flex-wrap gap-2 mb-4">
                  {MY_PROFILE.skills.map(s => (
                    <span key={s} className="chip-purple">{s}</span>
                  ))}
                </div>
                <div className="rounded-2xl p-4 mt-2"
                  style={{ background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.12)' }}>
                  <p className="text-xs font-medium mb-1" style={{ color: '#C4B5FD' }}>Profile strength</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                      <div className="h-full rounded-full" style={{ width: '82%', background: 'linear-gradient(90deg,#E8920D,#C4B5FD)' }} />
                    </div>
                    <span className="text-xs font-semibold" style={{ color: '#C4B5FD' }}>82%</span>
                  </div>
                  <p className="text-xs mt-2" style={{ color: '#4A4A47' }}>Add a portfolio video to reach 100%</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Brand-only: skills block (no tabs) */}
        {!isCreative && (
          <div className="glass p-5">
            <h2 className="text-sm font-semibold mb-3" style={{ color: '#E8E7E0' }}>Skills & focus areas</h2>
            <div className="flex flex-wrap gap-2">
              {MY_PROFILE.skills.map(s => (
                <span key={s} className="chip-purple">{s}</span>
              ))}
            </div>
          </div>
        )}

      </div>
    </AppShell>
  )
}
