'use client'
import { useState } from 'react'
import { Search } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import TalentCard from '@/components/explore/TalentCard'
import { TALENT_PROFILES } from '@/lib/data'
import { useUser } from '@/context/UserContext'

const ROLES = ['All', 'Model', 'Photographer', 'MUA', 'Stylist', 'Creative Director', 'Videographer']

export default function ExplorePage() {
  const { isBrand, userLocation } = useUser()
  const [search, setSearch]       = useState('')
  const [role, setRole]           = useState('All')
  const [availOnly, setAvailOnly] = useState(false)

  const filtered = TALENT_PROFILES.filter(t => {
    const matchRole   = role === 'All' || t.role.toLowerCase().includes(role.toLowerCase())
    const matchAvail  = !availOnly || t.isAvailable
    const q           = search.toLowerCase()
    const matchSearch = !q || t.name.toLowerCase().includes(q) || t.role.toLowerCase().includes(q) ||
      t.skills.some(s => s.toLowerCase().includes(q)) || t.location.toLowerCase().includes(q)
    return matchRole && matchAvail && matchSearch
  }).sort((a, b) => {
    if (isBrand) {
      const aLocal = a.location.toLowerCase().includes(userLocation.toLowerCase()) ? 0 : 1
      const bLocal = b.location.toLowerCase().includes(userLocation.toLowerCase()) ? 0 : 1
      return aLocal - bLocal
    }
    return 0
  })

  const localTalent = isBrand && !search && role === 'All' && !availOnly
    ? filtered.filter(t => t.location.toLowerCase().includes(userLocation.toLowerCase()))
    : []
  const otherTalent = isBrand && !search && role === 'All' && !availOnly
    ? filtered.filter(t => !t.location.toLowerCase().includes(userLocation.toLowerCase()))
    : filtered

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-6 page-enter">
        <div className="mb-6">
          <p className="section-eyebrow mb-1">{isBrand ? 'Find talent' : 'Explore'}</p>
          <div className="flex items-end justify-between">
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', letterSpacing: '-0.04em', fontWeight: 800, color: 'var(--ink-primary)' }}>
              {isBrand ? 'Find Talent' : 'Browse Talent'}
            </h1>
            <span className="text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)' }}>
              {TALENT_PROFILES.length} creatives
            </span>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--ink-muted)' }} />
          <input type="text" placeholder="Search by name, role, skill, location..."
            value={search} onChange={e => setSearch(e.target.value)} className="input pl-10" />
        </div>

        {/* Role + available toggle */}
        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide flex-1">
            {ROLES.map(r => (
              <button key={r} onClick={() => setRole(r)}
                className="whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-medium border transition-all flex-shrink-0"
                style={role === r
                  ? { background: 'var(--c-amber)', color: '#0a0a0f', borderColor: 'var(--c-amber)', fontFamily: 'var(--font-sans)' }
                  : { background: 'transparent', color: 'var(--ink-muted)', borderColor: 'var(--surface-border-hi)', fontFamily: 'var(--font-sans)' }}>
                {r}
              </button>
            ))}
          </div>
          <button onClick={() => setAvailOnly(!availOnly)}
            className="flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full border transition-all flex-shrink-0"
            style={availOnly
              ? { background: 'var(--c-teal-bg)', borderColor: 'rgba(29,158,117,0.3)', color: 'var(--c-teal-light)', fontFamily: 'var(--font-sans)' }
              : { background: 'transparent', borderColor: 'var(--surface-border-hi)', color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: availOnly ? 'var(--c-teal-light)' : 'var(--ink-muted)' }} />
            Available now
          </button>
        </div>

        <p className="text-xs mb-4" style={{ color: 'var(--ink-ghost)', fontFamily: 'var(--font-mono)' }}>
          {filtered.length} creatives found
        </p>

        {filtered.length === 0 ? (
          <div className="glass p-16 text-center">
            <p className="text-4xl mb-3">👤</p>
            <p className="font-bold mb-1" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
              No talent found
            </p>
            <p className="text-sm" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>Try adjusting your filters</p>
          </div>
        ) : localTalent.length > 0 ? (
          <div>
            <div className="mb-6">
              <p className="text-xs font-medium mb-3" style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}>
                📍 In {userLocation}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {localTalent.map((t, i) => <TalentCard key={t.id} talent={t} index={i} />)}
              </div>
            </div>
            {otherTalent.length > 0 && (
              <div>
                <p className="text-xs font-medium mb-3" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
                  Other cities
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 opacity-80">
                  {otherTalent.map((t, i) => <TalentCard key={t.id} talent={t} index={localTalent.length + i} />)}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filtered.map((t, i) => <TalentCard key={t.id} talent={t} index={i} />)}
          </div>
        )}
      </div>
    </AppShell>
  )
}
