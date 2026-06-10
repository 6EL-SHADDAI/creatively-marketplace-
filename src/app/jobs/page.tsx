'use client'
import { useState, useEffect } from 'react'
import { Search, LayoutGrid, LayoutList, MapPin, Zap } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import JobCard from '@/components/jobs/JobCard'
import CategoryFilter from '@/components/ui/CategoryFilter'
import { JOBS, CATEGORIES, FOR_YOU_JOB_IDS } from '@/lib/data'
import { useUser } from '@/context/UserContext'
import Link from 'next/link'
import clsx from 'clsx'

export default function JobsPage() {
  const { userLocation, userDiscipline } = useUser()
  const [search, setSearch]     = useState('')
  const [category, setCategory] = useState('All')
  const [view, setView]         = useState<'list' | 'grid'>('list')
  const [showForYou, setShowForYou] = useState(true)
  // forYouIds must be set in useEffect to avoid SSR/hydration mismatch
  const [forYouIds, setForYouIds] = useState<number[]>([1, 2, 3])

  useEffect(() => {
    const ids = FOR_YOU_JOB_IDS[userDiscipline] || FOR_YOU_JOB_IDS['default']
    setForYouIds(ids)
  }, [userDiscipline])

  const forYouJobs = JOBS.filter(j => forYouIds.includes(j.id)).slice(0, 3)

  const filtered = JOBS.filter(job => {
    const matchCat    = category === 'All' || job.category === category
    const q           = search.toLowerCase()
    const matchSearch = !q ||
      job.title.toLowerCase().includes(q) || job.brandName.toLowerCase().includes(q) ||
      job.location.toLowerCase().includes(q) || job.skills.some(s => s.toLowerCase().includes(q))
    return matchCat && matchSearch
  })

  const isFiltering = !!search || category !== 'All'
  const localJobs   = filtered.filter(j => j.location.toLowerCase().includes(userLocation.toLowerCase()) || j.location === 'Remote')
  const otherJobs   = filtered.filter(j => !j.location.toLowerCase().includes(userLocation.toLowerCase()) && j.location !== 'Remote')

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-6 page-enter">

        {/* Header */}
        <div className="mb-6">
          <p className="section-eyebrow mb-1">Jobs</p>
          <div className="flex items-end justify-between">
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', letterSpacing: '-0.04em', fontWeight: 800, color: 'var(--ink-primary)' }}>
              Find your next shoot
            </h1>
            <span className="text-xs flex items-center gap-1" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)' }}>
              <MapPin size={11} />{userLocation}
            </span>
          </div>
        </div>

        {/* FOR YOU — only shown when not filtering, set after hydration */}
        {showForYou && !isFiltering && forYouJobs.length > 0 && (
          <div className="mb-7">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Zap size={14} style={{ color: 'var(--c-amber)' }} />
                <span className="text-sm font-bold" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
                  For you
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full"
                  style={{ background: 'var(--c-amber-bg)', color: 'var(--c-amber)', fontFamily: 'var(--font-sans)' }}>
                  Matched to your profile
                </span>
              </div>
              <button onClick={() => setShowForYou(false)}
                className="text-xs hover:text-neutral-500 transition-colors"
                style={{ color: 'var(--ink-ghost)', fontFamily: 'var(--font-sans)' }}>
                Hide
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {forYouJobs.map((job, i) => <JobCard key={job.id} job={job} index={i} view="grid" />)}
            </div>
          </div>
        )}

        {/* Search + view toggle */}
        <div className="flex gap-3 mb-4">
          <div className="flex-1 relative">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--ink-muted)' }} />
            <input type="text" placeholder="Search jobs, brands, skills, locations..."
              value={search} onChange={e => setSearch(e.target.value)}
              className="input pl-10" />
          </div>
          <div className="flex rounded-xl overflow-hidden" style={{ border: '1px solid var(--surface-border-hi)' }}>
            {(['list','grid'] as const).map(v => (
              <button key={v} onClick={() => setView(v)} className="px-3 py-2 transition-colors"
                style={{ background: view === v ? 'var(--c-amber)' : 'transparent', color: view === v ? '#0a0a0f' : 'var(--ink-muted)' }}>
                {v === 'list' ? <LayoutList size={16} /> : <LayoutGrid size={16} />}
              </button>
            ))}
          </div>
        </div>

        {/* Category filter */}
        <div className="mb-5">
          <CategoryFilter categories={CATEGORIES} selected={category} onChange={setCategory} />
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="glass p-10 text-center">
            <p className="text-4xl mb-3">🔍</p>
            <p className="font-bold mb-2" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)' }}>
              No {category !== 'All' ? category.toLowerCase() : ''} jobs found
            </p>
            <p className="text-sm mb-5" style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}>
              {category !== 'All' ? `No ${category} jobs in ${userLocation} right now.` : `Nothing matched your search.`}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button onClick={() => { setSearch(''); setCategory('All') }} className="btn btn-primary btn-md">
                Clear filters
              </button>
              <Link href="/jobs" onClick={() => { setSearch(''); setCategory('All') }} className="btn btn-outline btn-md">
                Browse all {JOBS.length} jobs
              </Link>
            </div>
            {category !== 'All' && (
              <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <p className="text-xs mb-3" style={{ color: 'var(--ink-muted)' }}>You might also like:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {JOBS.slice(0, 3).map(j => (
                    <Link key={j.id} href={`/jobs/${j.id}`}
                      className="text-xs px-3 py-1.5 rounded-full border transition-colors hover:border-purple-700"
                      style={{ borderColor: 'var(--surface-border)', color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}>
                      {j.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : isFiltering ? (
          <div>
            <p className="text-xs mb-4" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)' }}>
              {filtered.length} {filtered.length === 1 ? 'job' : 'jobs'}
              {category !== 'All' && ` in ${category}`}
              {search && ` for "${search}"`}
            </p>
            <div className={clsx(view === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-3' : 'space-y-3')}>
              {filtered.map((job, i) => <JobCard key={job.id} job={job} view={view} index={i} />)}
            </div>
          </div>
        ) : (
          <div>
            {localJobs.length > 0 && (
              <div className="mb-7">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={12} style={{ color: 'var(--ink-tertiary)' }} />
                  <span className="text-sm font-medium" style={{ color: 'var(--ink-secondary)', fontFamily: 'var(--font-sans)' }}>
                    {userLocation} &amp; Remote
                  </span>
                  <span className="text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)' }}>
                    ({localJobs.length})
                  </span>
                </div>
                <div className={clsx(view === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-3' : 'space-y-3')}>
                  {localJobs.map((job, i) => <JobCard key={job.id} job={job} view={view} index={i} />)}
                </div>
              </div>
            )}
            {otherJobs.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-medium" style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}>Other cities</span>
                  <span className="text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)' }}>({otherJobs.length})</span>
                </div>
                <div className={clsx(view === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-3' : 'space-y-3', 'opacity-75')}>
                  {otherJobs.map((job, i) => <JobCard key={job.id} job={job} view={view} index={localJobs.length + i} />)}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </AppShell>
  )
}
