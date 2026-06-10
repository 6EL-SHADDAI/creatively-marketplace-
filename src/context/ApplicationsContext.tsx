'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type AppStatus = 'applied' | 'viewed' | 'shortlisted' | 'booked' | 'declined'

export interface Application {
  id: string
  jobId: number
  jobTitle: string
  brandName: string
  brandInitials: string
  brandColor: string
  location: string
  rate: string
  category: string
  appliedAt: string
  status: AppStatus
}

interface ApplicationsContextType {
  applications: Application[]
  applyToJob: (jobId: number, jobData: Omit<Application, 'id' | 'appliedAt' | 'status'>) => void
  hasApplied: (jobId: number) => boolean
  updateStatus: (id: string, status: AppStatus) => void
}

const ApplicationsContext = createContext<ApplicationsContextType>({
  applications: [],
  applyToJob: () => {},
  hasApplied: () => false,
  updateStatus: () => {},
})

// Seed data so the applications screen always has content
const SEED_APPLICATIONS: Application[] = [
  { id: 'seed-1', jobId: 3, jobTitle: 'MUA for Music Video Shoot', brandName: 'Mkulima Records', brandInitials: 'MK', brandColor: '#BA7517', location: 'Johannesburg', rate: 'R5 200', category: 'MUA', appliedAt: '2 days ago', status: 'shortlisted' },
  { id: 'seed-2', jobId: 9, jobTitle: 'Runway Model — Fashion Week Joburg', brandName: 'SAFW Official', brandInitials: 'SF', brandColor: '#C44B97', location: 'Johannesburg', rate: 'R2 800', category: 'Modelling', appliedAt: '3 days ago', status: 'viewed' },
  { id: 'seed-3', jobId: 5, jobTitle: 'Content Creator / UGC Model', brandName: 'Glow Republic SA', brandInitials: 'GR', brandColor: '#E8920D', location: 'Remote', rate: 'R1 200/video', category: 'Modelling', appliedAt: '5 days ago', status: 'applied' },
]

export function ApplicationsProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<Application[]>(SEED_APPLICATIONS)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('creatively_applications')
      if (saved) {
        const parsed = JSON.parse(saved) as Application[]
        // Merge seed + saved, dedup by jobId
        const merged = [...SEED_APPLICATIONS]
        parsed.forEach(p => {
          if (!merged.find(m => m.jobId === p.jobId)) merged.push(p)
        })
        setApplications(merged)
      }
    } catch {}
  }, [])

  const persist = (apps: Application[]) => {
    setApplications(apps)
    try { localStorage.setItem('creatively_applications', JSON.stringify(apps)) } catch {}
  }

  const applyToJob = (jobId: number, jobData: Omit<Application, 'id' | 'appliedAt' | 'status'>) => {
    if (applications.find(a => a.jobId === jobId)) return
    const newApp: Application = {
      ...jobData,
      id: `app-${Date.now()}`,
      jobId,
      appliedAt: 'Just now',
      status: 'applied',
    }
    persist([newApp, ...applications])
  }

  const hasApplied = (jobId: number) => applications.some(a => a.jobId === jobId)

  const updateStatus = (id: string, status: AppStatus) => {
    persist(applications.map(a => a.id === id ? { ...a, status } : a))
  }

  return (
    <ApplicationsContext.Provider value={{ applications, applyToJob, hasApplied, updateStatus }}>
      {children}
    </ApplicationsContext.Provider>
  )
}

export const useApplications = () => useContext(ApplicationsContext)
