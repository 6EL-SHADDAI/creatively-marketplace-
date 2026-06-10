'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import { MY_PROFILE } from '@/lib/data'
import { useUser } from '@/context/UserContext'

export default function EditProfilePage() {
  const router = useRouter()
  const { setUserName, setUserLocation } = useUser()
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    name:      MY_PROFILE.name,
    role:      MY_PROFILE.role,
    location:  MY_PROFILE.location,
    bio:       MY_PROFILE.bio,
    instagram: MY_PROFILE.instagram || '',
    dayRate:   MY_PROFILE.dayRate   || '',
  })
  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }))

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    setUserName(form.name)
    setUserLocation(form.location.split(',')[0].trim())
    setSaved(true)
    setTimeout(() => router.push('/profile'), 900)
  }

  const FIELDS = [
    { k:'name',     label:'Full name',     ph:'Your full name' },
    { k:'role',     label:'Creative role', ph:'e.g. Model, Photographer, MUA' },
    { k:'location', label:'Location',      ph:'City, Province' },
  ]

  const btnStyle = saved
    ? { background:'rgba(29,158,117,0.15)', border:'1px solid rgba(29,158,117,0.2)', color:'var(--c-teal-light)', cursor:'default' as const, fontFamily:'var(--font-sans)' }
    : { fontFamily:'var(--font-sans)' }

  return (
    <AppShell>
      <div className="max-w-xl mx-auto px-4 md:px-6 py-6 page-enter">
        <div className="mb-6">
          <p className="section-eyebrow mb-1">Profile</p>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'1.75rem', fontWeight:800, letterSpacing:'-0.04em', color:'var(--ink-primary)' }}>
            Edit Profile
          </h1>
        </div>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="glass p-5 space-y-4">
            <h2 className="text-sm font-bold" style={{ color:'var(--ink-primary)', fontFamily:'var(--font-display)', letterSpacing:'-0.02em' }}>
              Basic info
            </h2>
            {FIELDS.map(f => (
              <div key={f.k}>
                <label className="label">{f.label}</label>
                <input className="input" placeholder={f.ph}
                  value={(form as Record<string,string>)[f.k]}
                  onChange={e => set(f.k, e.target.value)} />
              </div>
            ))}
          </div>

          <div className="glass p-5">
            <h2 className="text-sm font-bold mb-4" style={{ color:'var(--ink-primary)', fontFamily:'var(--font-display)', letterSpacing:'-0.02em' }}>
              Bio
            </h2>
            <textarea className="input resize-none" rows={4} value={form.bio}
              onChange={e => set('bio', e.target.value)}
              placeholder="Tell brands about yourself, your style, and what you specialise in." />
          </div>

          <div className="glass p-5 space-y-4">
            <h2 className="text-sm font-bold" style={{ color:'var(--ink-primary)', fontFamily:'var(--font-display)', letterSpacing:'-0.02em' }}>
              Rates &amp; socials
            </h2>
            <div>
              <label className="label">Day rate (ZAR)</label>
              <input className="input" placeholder="e.g. R3 500"
                value={form.dayRate} onChange={e => set('dayRate', e.target.value)} />
            </div>
            <div>
              <label className="label">Instagram handle</label>
              <input className="input" placeholder="@yourhandle"
                value={form.instagram} onChange={e => set('instagram', e.target.value)} />
            </div>
          </div>

          <button type="submit" disabled={saved} className="btn btn-primary btn-lg w-full" style={btnStyle}>
            {saved ? <><CheckCircle size={16}/> Saved!</> : 'Save profile'}
          </button>
        </form>
      </div>
    </AppShell>
  )
}
