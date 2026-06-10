'use client'
import { Bookmark } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import JobCard from '@/components/jobs/JobCard'
import { JOBS } from '@/lib/data'
import Link from 'next/link'
import { useSavedJobs } from '@/hooks/useSavedJobs'

export default function SavedJobsPage() {
  const { savedIds } = useSavedJobs()
  const savedJobs = JOBS.filter(j => savedIds.includes(j.id))

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto px-4 md:px-6 py-6 page-enter">
        <div className="mb-6">
          <p className="section-eyebrow mb-1">Library</p>
          <div className="flex items-end justify-between">
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'1.75rem', letterSpacing:'-0.04em', fontWeight:800, color:'var(--ink-primary)' }}>
              Saved Jobs
            </h1>
            <span className="text-xs" style={{ color:'var(--ink-ghost)', fontFamily:'var(--font-mono)' }}>{savedJobs.length} saved</span>
          </div>
        </div>

        {savedJobs.length === 0 ? (
          <div className="glass p-16 text-center">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background:'var(--c-violet-bg)', border:'1px solid rgba(124,58,237,0.15)' }}>
              <Bookmark size={24} style={{ color:'var(--c-amber-bright)' }} />
            </div>
            <p className="font-bold mb-2" style={{ color:'var(--ink-primary)', fontFamily:'var(--font-display)', letterSpacing:'-0.02em' }}>
              No saved jobs yet
            </p>
            <p className="text-sm mb-6" style={{ color:'var(--ink-muted)', fontFamily:'var(--font-sans)' }}>
              Tap the bookmark on any job to save it for later.
            </p>
            <Link href="/jobs" className="btn btn-primary btn-md" style={{ fontFamily:'var(--font-sans)' }}>Browse jobs</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {savedJobs.map((job, i) => <JobCard key={job.id} job={job} index={i} />)}
          </div>
        )}
      </div>
    </AppShell>
  )
}
