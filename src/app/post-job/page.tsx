'use client'
import { useState } from 'react'
import { CheckCircle, Zap } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import Link from 'next/link'
import { useBrandListings } from '@/context/BrandListingsContext'
import { useUser } from '@/context/UserContext'

const TYPES    = ['Model','Photographer','Stylist','MUA','Creative Director','Videographer','Designer','Hair Stylist','Retoucher','Producer','Other']
const USAGE    = ['Digital only','Print + digital','Unlimited (buyout)','In-store only','Social media only','Personal use']
const DURATION = ['Half day (4 hrs)','Full day (8 hrs)','2 days','3 days','1 week','Multi-week','Ongoing']

export default function PostJobPage() {
  const { addListing } = useBrandListings()
  const { userLocation } = useUser()
  const [done, setDone] = useState(false)
  const [type, setType] = useState('Model')
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    title: '', shootType: '', date: '', duration: 'Full day (8 hrs)',
    location: userLocation, budget: '',
    description: '', requirements: '', usageRights: 'Digital only',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }))

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.title.trim())       e.title       = 'Required'
    if (!form.location.trim())    e.location    = 'Required'
    if (!form.description.trim()) e.description = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    // ALL fields now passed — previously description/requirements/usageRights were dropped
    addListing({
      title:        form.title,
      category:     type,
      location:     form.location,
      date:         form.date || 'TBD',
      rate:         form.budget ? `R ${form.budget}` : 'Negotiable',
      duration:     form.duration,
      description:  form.description,
      requirements: form.requirements,
      usageRights:  form.usageRights,
      shootType:    form.shootType,
    })
    setDone(true)
  }

  if (done) return (
    <AppShell>
      <div className="max-w-lg mx-auto px-4 py-20 text-center page-enter">
        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ background: 'rgba(29,158,117,0.12)', border: '1px solid rgba(29,158,117,0.2)', boxShadow: '0 0 40px rgba(29,158,117,0.1)' }}>
          <CheckCircle size={36} style={{ color: 'var(--c-teal-light)' }} />
        </div>
        <h2 className="mb-2" style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', letterSpacing: '-0.04em', color: 'var(--ink-primary)' }}>
          Job posted!
        </h2>
        <p className="mb-8 leading-relaxed" style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}>
          Your listing is live. Head to your dashboard to manage applicants as they come in.
        </p>
        <div className="flex flex-col gap-3">
          <Link href="/brand/listings" className="btn btn-primary btn-lg w-full">View my listings →</Link>
          <button onClick={() => {
            setDone(false); setStep(1)
            setForm({ title:'', shootType:'', date:'', duration:'Full day (8 hrs)', location:userLocation, budget:'', description:'', requirements:'', usageRights:'Digital only' })
          }} className="btn btn-outline btn-lg w-full">Post another job</button>
        </div>
      </div>
    </AppShell>
  )

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto px-4 md:px-6 py-6 page-enter">
        <div className="mb-6">
          <p className="section-eyebrow mb-1">Brands</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', letterSpacing: '-0.04em', fontWeight: 800, color: 'var(--ink-primary)' }}>
            Post a job
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}>
            Find the right creative for your next project
          </p>
        </div>

        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {[1,2,3].map(s => (
            <div key={s} className="flex-1 h-0.5 rounded-full transition-all duration-300"
              style={{ background: s <= step ? 'linear-gradient(90deg, var(--c-amber), var(--c-amber-dim))' : 'rgba(255,255,255,0.06)' }} />
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Step 1 */}
          {step === 1 && (
            <div className="space-y-4 page-enter">
              <div className="glass p-5">
                <h2 className="text-sm font-bold mb-4" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
                  Job details
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="label">Job title *</label>
                    <input className={`input ${errors.title ? 'border-red-900' : ''}`}
                      placeholder="e.g. Editorial model for winter campaign"
                      value={form.title} onChange={e => set('title', e.target.value)} />
                    {errors.title && <p className="text-xs mt-1" style={{ color: 'var(--c-urgent)' }}>{errors.title}</p>}
                  </div>
                  <div>
                    <label className="label">Shoot / project type</label>
                    <input className="input" placeholder="e.g. Lookbook, campaign, music video..."
                      value={form.shootType} onChange={e => set('shootType', e.target.value)} />
                  </div>
                </div>
              </div>

              <div className="glass p-5">
                <h2 className="text-sm font-bold mb-4" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
                  Creative type needed
                </h2>
                <div className="flex flex-wrap gap-2">
                  {TYPES.map(t => (
                    <button key={t} type="button" onClick={() => setType(t)}
                      className="px-4 py-2 rounded-xl text-xs font-medium border transition-all"
                      style={type === t
                        ? { background: 'linear-gradient(135deg,#F5A623,#E8920D)', color: '#fff', borderColor: 'transparent', boxShadow: '0 4px 12px rgba(245,166,35,0.3)', fontFamily: 'var(--font-sans)' }
                        : { background: 'transparent', color: 'var(--ink-muted)', borderColor: 'var(--surface-border-hi)', fontFamily: 'var(--font-sans)' }}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <button type="button" onClick={() => setStep(2)} className="btn btn-primary btn-lg w-full">
                Next: Schedule &amp; Location →
              </button>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="space-y-4 page-enter">
              <div className="glass p-5">
                <h2 className="text-sm font-bold mb-4" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
                  Schedule &amp; location
                </h2>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="label">Date</label>
                    <input type="date" className="input" value={form.date} onChange={e => set('date', e.target.value)} />
                  </div>
                  <div>
                    <label className="label">Duration</label>
                    <select className="input" value={form.duration} onChange={e => set('duration', e.target.value)}>
                      {DURATION.map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Location *</label>
                    <input className={`input ${errors.location ? 'border-red-900' : ''}`}
                      placeholder="City or Remote" value={form.location} onChange={e => set('location', e.target.value)} />
                    {errors.location && <p className="text-xs mt-1" style={{ color: 'var(--c-urgent)' }}>{errors.location}</p>}
                  </div>
                  <div>
                    <label className="label">Budget (ZAR)</label>
                    <input className="input" placeholder="R 0 000" value={form.budget} onChange={e => set('budget', e.target.value)} />
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="btn btn-outline btn-lg flex-1">← Back</button>
                <button type="button" onClick={() => setStep(3)} className="btn btn-primary btn-lg flex-1">Next: Description →</button>
              </div>
            </div>
          )}

          {/* Step 3 — ALL fields now captured */}
          {step === 3 && (
            <div className="space-y-4 page-enter">
              <div className="glass p-5 space-y-4">
                <h2 className="text-sm font-bold" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
                  Job description
                </h2>
                <div>
                  <label className="label">Description *</label>
                  <textarea className={`input min-h-[100px] resize-none ${errors.description ? 'border-red-900' : ''}`}
                    placeholder="Describe the shoot, the look you need, what's provided on set..." rows={5}
                    value={form.description} onChange={e => set('description', e.target.value)} />
                  {errors.description && <p className="text-xs mt-1" style={{ color: 'var(--c-urgent)' }}>{errors.description}</p>}
                </div>
                <div>
                  <label className="label">Specific requirements</label>
                  <textarea className="input resize-none" placeholder="Height, size, experience level, equipment needed..." rows={3}
                    value={form.requirements} onChange={e => set('requirements', e.target.value)} />
                </div>
                <div>
                  <label className="label">Usage rights</label>
                  <select className="input" value={form.usageRights} onChange={e => set('usageRights', e.target.value)}>
                    {USAGE.map(u => <option key={u}>{u}</option>)}
                  </select>
                  <p className="text-xs mt-1.5" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
                    Be explicit — prevents disputes after the shoot.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(2)} className="btn btn-outline btn-lg flex-1">← Back</button>
                <button type="submit" className="btn btn-primary btn-lg flex-1"><Zap size={16} /> Post job</button>
              </div>
              <p className="text-xs text-center" style={{ color: 'var(--ink-ghost)', fontFamily: 'var(--font-sans)' }}>
                Jobs are reviewed and go live within 1 hour
              </p>
            </div>
          )}
        </form>
      </div>
    </AppShell>
  )
}
