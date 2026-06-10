// Single source of truth — UserRole defined here only
export type UserRole = 'creative' | 'brand'

export interface Job {
  id: number
  title: string
  brandName: string
  brandInitials: string
  brandColor: string
  category: string
  location: string
  date: string
  rate: string
  duration: string
  usageRights: string
  description: string
  requirements: string
  isPaid: boolean
  isRemoteOk: boolean
  skills: string[]
  brandRating: number
  brandBookings: number
  isVerified: boolean
  // Urgency/live signals
  applicantCount?: number
  closingIn?: string     // e.g. "Closes tonight", "2 days left"
  urgencyLevel?: 'hot' | 'live' | 'urgent' | null
  postedAgo?: string     // e.g. "Just posted", "4m ago"
}

export interface TalentProfile {
  id: number
  name: string
  initials: string
  color: string
  role: string
  location: string
  rating: number
  bookings: number
  isAvailable: boolean
  skills: string[]
  bio: string
  categories: string[]
  dayRate?: string
  instagram?: string
  portfolioColors?: string[]
}

export interface Conversation {
  id: number
  otherPersonName: string
  otherPersonInitials: string
  otherPersonColor: string
  otherPersonRole: string
  lastMessage: string
  timestamp: string
  unreadCount: number
  jobTitle: string
}

export interface Message {
  id: number
  conversationId: number
  text: string
  timestamp: string
  isSentByMe: boolean
}

export interface AppNotification {
  id: number
  type: 'application' | 'message' | 'job_match' | 'booking'
  title: string
  body: string
  timestamp: string
  isRead: boolean
  iconEmoji: string
}

export interface UserProfile {
  name: string
  initials: string
  role: string
  location: string
  bio: string
  bookings: number
  rating: number
  yearsActive: number
  skills: string[]
  categories: string[]
  instagram?: string
  dayRate?: string
}

// AI types
export interface AIMatchResult {
  jobId: number
  score: number
  reason: string
  highlights: string[]
}

export interface AIBriefAnalysis {
  clarity: number
  completeness: number
  suggestions: string[]
  missingFields: string[]
  strengthSummary: string
}
