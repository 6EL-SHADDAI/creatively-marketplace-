'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type ApplicantStatus = 'applied' | 'shortlisted' | 'booked' | 'declined'

export interface Applicant {
  id: string
  name: string
  initials: string
  color: string
  role: string
  location: string
  rating: number
  appliedAt: string
  status: ApplicantStatus
  dayRate: string
  skills: string[]
}

export interface BrandListing {
  id: string
  title: string
  category: string
  location: string
  date: string
  rate: string
  duration: string
  description: string       // was being dropped — now saved
  requirements: string      // was being dropped — now saved
  usageRights: string       // was being dropped — now saved
  shootType: string
  postedAt: string
  status: 'active' | 'closed' | 'draft'
  applicants: Applicant[]
}

const SEED_LISTINGS: BrandListing[] = [
  {
    id: 'listing-1',
    title: 'Editorial Model — Winter Campaign',
    category: 'Modelling', location: 'Johannesburg', date: '28 Jun 2025',
    rate: 'R3 500', duration: 'Full day', description: 'Winter campaign for our Elevation collection. Shooting at a Sandton studio with a team of 6.',
    requirements: "Female model, 5'8\"–5'11\", sizes 6–10.", usageRights: 'Print + Digital',
    shootType: 'Campaign', postedAt: '2 days ago', status: 'active',
    applicants: [
      { id:'a1', name:'Lerato Abrams',  initials:'LA', color:'#A78BFA', role:'Model',  location:'Johannesburg', rating:4.9, appliedAt:'1 day ago',  status:'shortlisted', dayRate:'R3 500', skills:['Editorial','Runway','Commercial'] },
      { id:'a2', name:'Zintle Mokoena', initials:'ZM', color:'#C44B97', role:'Model',  location:'Johannesburg', rating:4.6, appliedAt:'1 day ago',  status:'applied',     dayRate:'R2 800', skills:['Editorial','Swimwear'] },
      { id:'a3', name:'Palesa Dube',    initials:'PD', color:'#D85A30', role:'Model',  location:'Pretoria',     rating:4.4, appliedAt:'2 days ago', status:'applied',     dayRate:'R2 500', skills:['Commercial','E-Commerce'] },
    ],
  },
  {
    id: 'listing-2',
    title: 'Hair Stylist — Product Campaign',
    category: 'Styling', location: 'Cape Town', date: '5 Jul 2025',
    rate: 'R4 500', duration: '2 days', description: 'Hair campaign for a premium product launch.',
    requirements: 'Certified stylist with natural hair experience.', usageRights: 'Digital Only',
    shootType: 'Campaign', postedAt: '4 days ago', status: 'active',
    applicants: [
      { id:'a4', name:'Nadia Ferreira', initials:'NF', color:'#D85A30', role:'Stylist', location:'Durban',    rating:4.6, appliedAt:'3 days ago', status:'applied', dayRate:'R4 500', skills:['Natural Hair','Fashion'] },
      { id:'a5', name:'Busi Khumalo',   initials:'BK', color:'#1D9E75', role:'Stylist', location:'Cape Town', rating:4.8, appliedAt:'4 days ago', status:'booked',  dayRate:'R5 000', skills:['Afro','Commercial'] },
    ],
  },
  {
    id: 'listing-3',
    title: 'Videographer — Brand Content',
    category: 'Videography', location: 'Remote', date: 'Ongoing',
    rate: 'R6 000', duration: 'Ongoing', description: 'Monthly brand content for social channels.',
    requirements: 'Own gimbal and editing setup.', usageRights: 'Social Media Only',
    shootType: 'Social Content', postedAt: '1 week ago', status: 'active',
    applicants: [
      { id:'a6', name:'Keamo Sithole', initials:'KS', color:'#185FA5', role:'Videographer', location:'Pretoria', rating:4.5, appliedAt:'5 days ago', status:'applied', dayRate:'R7 500', skills:['Cinematic','Drone'] },
    ],
  },
]

interface BrandListingsContextType {
  listings: BrandListing[]
  addListing: (data: Omit<BrandListing, 'id' | 'postedAt' | 'applicants' | 'status'>) => void
  updateApplicantStatus: (listingId: string, applicantId: string, status: ApplicantStatus) => void
}

const BrandListingsContext = createContext<BrandListingsContextType>({
  listings: SEED_LISTINGS,
  addListing: () => {},
  updateApplicantStatus: () => {},
})

const STORAGE_KEY = 'creatively_brand_listings'

export function BrandListingsProvider({ children }: { children: ReactNode }) {
  const [listings, setListings] = useState<BrandListing[]>(SEED_LISTINGS)
  const [hydrated, setHydrated] = useState(false)

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed: BrandListing[] = JSON.parse(saved)
        // Merge: keep seeds, append user-created ones
        const userListings = parsed.filter(p => !SEED_LISTINGS.find(s => s.id === p.id))
        setListings([...SEED_LISTINGS, ...userListings])
      }
    } catch {}
    setHydrated(true)
  }, [])

  const persist = (next: BrandListing[]) => {
    setListings(next)
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch {}
  }

  const addListing = (data: Omit<BrandListing, 'id' | 'postedAt' | 'applicants' | 'status'>) => {
    const newListing: BrandListing = {
      ...data,
      id:         `listing-${Date.now()}`,
      postedAt:   'Just now',
      status:     'active',
      applicants: [],
    }
    persist([newListing, ...listings])
  }

  const updateApplicantStatus = (listingId: string, applicantId: string, status: ApplicantStatus) => {
    persist(listings.map(l =>
      l.id === listingId
        ? { ...l, applicants: l.applicants.map(a => a.id === applicantId ? { ...a, status } : a) }
        : l
    ))
  }

  if (!hydrated) return null // prevent flash before hydration

  return (
    <BrandListingsContext.Provider value={{ listings, addListing, updateApplicantStatus }}>
      {children}
    </BrandListingsContext.Provider>
  )
}

export const useBrandListings = () => useContext(BrandListingsContext)
