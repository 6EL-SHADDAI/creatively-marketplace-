'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import MeshBackground from '@/components/ui/MeshBackground'
import { useUser } from '@/context/UserContext'
import type { UserRole } from '@/types'

const CREATIVE_ROLES = ['Model','Photographer','MUA','Stylist','Creative Director','Videographer','Designer','Other']

export default function SignupPage() {
  const router = useRouter()
  const { setRole, setUserName, setUserLocation, setUserDiscipline } = useUser()
  const [step, setStep]                 = useState(1)
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)
  const [discipline, setDiscipline]     = useState('Model')
  const [form, setForm]                 = useState({ name: '', email: '', password: '', location: '' })
  const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedRole) setRole(selectedRole)
    if (form.name)     setUserName(form.name)
    if (form.location) setUserLocation(form.location)
    if (selectedRole === 'creative') setUserDiscipline(discipline)
    router.push(selectedRole === 'brand' ? '/brand/listings' : '/jobs')
  }

  const ROLES = [
    {
      id: 'creative' as UserRole,
      label: 'Creative / Talent',
      desc: 'Model, photographer, stylist, MUA, director, designer & more',
      color: '#A78BFA',
      bg: 'rgba(124,58,237,0.10)',
      border: 'rgba(124,58,237,0.22)',
    },
    {
      id: 'brand' as UserRole,
      label: 'Brand / Client',
      desc: 'Agency, brand owner, production house, independent client',
      color: '#34D399',
      bg: 'rgba(16,185,129,0.10)',
      border: 'rgba(16,185,129,0.22)',
    },
  ]

  const steps = ['You are…', 'Your craft', 'Account']
  const totalSteps = selectedRole === 'brand' ? 2 : 3

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative" style={{ background: 'var(--canvas)' }}>
      <MeshBackground />

      <div className="relative z-10 w-full max-w-sm">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-1">
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.4rem',
                letterSpacing: '-0.04em',
                color: 'var(--ink-primary)',
              }}
            >
              Creatively
            </span>
            <span className="w-1.5 h-1.5 rounded-full self-start mt-1 ml-0.5" style={{ background: 'var(--c-amber)' }} />
          </Link>
        </div>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].slice(0, selectedRole === 'brand' ? 2 : 3).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300"
                style={{
                  background: s < step
                    ? 'var(--c-teal)'
                    : s === step
                    ? 'var(--c-amber)'
                    : 'var(--surface-02)',
                  color: s < step ? '#fff' : s === step ? '#0a0a0f' : 'var(--ink-muted)',
                  border: `1px solid ${s < step ? 'transparent' : s === step ? 'var(--c-amber)' : 'var(--surface-border-hi)'}`,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                }}
              >
                {s < step ? <Check size={10} /> : s}
              </div>
              {i < (selectedRole === 'brand' ? 1 : 2) && (
                <div
                  className="w-8 h-px transition-all duration-300"
                  style={{ background: s < step ? 'var(--c-teal)' : 'var(--surface-border)' }}
                />
              )}
            </div>
          ))}
        </div>

        {/* ── Step 1: Role ── */}
        {step === 1 && (
          <div className="page-enter">
            <h1
              className="text-center mb-1"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.6rem',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                color: 'var(--ink-primary)',
              }}
            >
              Join Creatively
            </h1>
            <p className="text-center text-sm mb-6" style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}>
              South Africa's creative talent marketplace
            </p>

            <div className="space-y-3">
              {ROLES.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => { setSelectedRole(opt.id); setStep(opt.id === 'creative' ? 2 : 3) }}
                  className="w-full p-4 text-left transition-all duration-150 rounded-xl group"
                  style={{
                    background: 'var(--surface-01)',
                    border: `1px solid var(--surface-border-hi)`,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = opt.border
                    ;(e.currentTarget as HTMLButtonElement).style.background = opt.bg
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--surface-border-hi)'
                    ;(e.currentTarget as HTMLButtonElement).style.background = 'var(--surface-01)'
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p
                        className="font-bold text-sm mb-1"
                        style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}
                      >
                        {opt.label}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}>
                        {opt.desc}
                      </p>
                    </div>
                    <ArrowRight size={16} className="flex-shrink-0 ml-3" style={{ color: opt.color }} />
                  </div>
                </button>
              ))}
            </div>

            <p className="text-center mt-6 text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
              Already have an account?{' '}
              <Link href="/auth/login" className="font-semibold transition-colors hover:text-amber-300" style={{ color: 'var(--c-amber)' }}>
                Sign in
              </Link>
            </p>
          </div>
        )}

        {/* ── Step 2: Discipline (creative only) ── */}
        {step === 2 && (
          <div className="page-enter">
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-1.5 text-xs mb-5 transition-colors hover:text-white"
              style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}
            >
              <ArrowLeft size={12} /> Back
            </button>

            <h1
              className="mb-1"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                color: 'var(--ink-primary)',
              }}
            >
              What do you do?
            </h1>
            <p className="text-sm mb-5" style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}>
              We'll personalise your feed and AI matching
            </p>

            <div
              className="p-4 rounded-xl mb-4"
              style={{
                background: 'var(--surface-01)',
                border: '1px solid var(--surface-border-hi)',
              }}
            >
              <div className="flex flex-wrap gap-2">
                {CREATIVE_ROLES.map(r => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setDiscipline(r)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150"
                    style={
                      discipline === r
                        ? {
                            background: 'var(--c-amber)',
                            color: '#0a0a0f',
                            border: '1px solid transparent',
                            fontFamily: 'var(--font-sans)',
                            fontWeight: 700,
                          }
                        : {
                            background: 'transparent',
                            color: 'var(--ink-tertiary)',
                            border: '1px solid var(--surface-border-hi)',
                            fontFamily: 'var(--font-sans)',
                          }
                    }
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={() => setStep(3)} className="btn btn-primary btn-lg w-full">
              Continue <ArrowRight size={14} />
            </button>
          </div>
        )}

        {/* ── Step 3: Account details ── */}
        {step === 3 && (
          <div className="page-enter">
            <button
              onClick={() => setStep(selectedRole === 'creative' ? 2 : 1)}
              className="flex items-center gap-1.5 text-xs mb-5 transition-colors hover:text-white"
              style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}
            >
              <ArrowLeft size={12} /> Back
            </button>

            <div className="mb-5">
              <h1
                className="mb-1"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem',
                  fontWeight: 800,
                  letterSpacing: '-0.04em',
                  color: 'var(--ink-primary)',
                }}
              >
                Create your account
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <span
                  className="text-xs px-2.5 py-1 rounded-full font-semibold"
                  style={{
                    background: selectedRole === 'creative' ? 'var(--c-violet-bg)' : 'var(--c-teal-bg)',
                    border: `1px solid ${selectedRole === 'creative' ? 'var(--c-violet-border)' : 'var(--c-teal-border)'}`,
                    color: selectedRole === 'creative' ? 'var(--c-violet-pale)' : 'var(--c-teal-light)',
                    fontFamily: 'var(--font-sans)',
                  }}
                >
                  {selectedRole === 'creative' ? discipline : 'Brand / Client'}
                </span>
              </div>
            </div>

            <div
              className="p-5 rounded-xl"
              style={{
                background: 'var(--surface-01)',
                border: '1px solid var(--surface-border-hi)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
              }}
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="label">
                    {selectedRole === 'creative' ? 'Your name' : 'Brand / company name'}
                  </label>
                  <input
                    className="input"
                    placeholder={selectedRole === 'creative' ? 'Lerato Abrams' : 'Threads & Fabric Co.'}
                    value={form.name}
                    onChange={e => set('name', e.target.value)}
                  />
                </div>
                <div>
                  <label className="label">Email</label>
                  <input
                    type="email"
                    className="input"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={e => set('email', e.target.value)}
                  />
                </div>
                <div>
                  <label className="label">Password</label>
                  <input
                    type="password"
                    className="input"
                    placeholder="Min 8 characters"
                    value={form.password}
                    onChange={e => set('password', e.target.value)}
                  />
                </div>
                <div>
                  <label className="label">Your city</label>
                  <input
                    className="input"
                    placeholder="e.g. Johannesburg, Cape Town, Durban"
                    value={form.location}
                    onChange={e => set('location', e.target.value)}
                  />
                  <p className="text-xs mt-1.5" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
                    Used to surface relevant local jobs first.
                  </p>
                </div>

                <button type="submit" className="btn btn-primary btn-lg w-full">
                  Create account <ArrowRight size={14} />
                </button>
              </form>

              <p className="text-center mt-4 text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
                Already have an account?{' '}
                <Link
                  href="/auth/login"
                  className="font-semibold transition-colors hover:text-amber-300"
                  style={{ color: 'var(--c-amber)' }}
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
