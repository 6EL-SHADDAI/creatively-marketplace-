'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import MeshBackground from '@/components/ui/MeshBackground'
import { useUser } from '@/context/UserContext'

export default function LoginPage() {
  const router = useRouter()
  const { role } = useUser()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [loading, setLoading]   = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      router.push(role === 'brand' ? '/brand/listings' : '/jobs')
    }, 700)
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative"
      style={{ background: 'var(--canvas)' }}
    >
      <MeshBackground />

      <div className="relative z-10 w-full max-w-sm">

        {/* Wordmark */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-1 mb-8">
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.5rem',
                letterSpacing: '-0.04em',
                color: 'var(--ink-primary)',
              }}
            >
              Creatively
            </span>
            <span className="w-2 h-2 rounded-full self-start mt-1 ml-0.5" style={{ background: 'var(--c-amber)' }} />
          </Link>

          <h1
            className="mb-2"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.75rem',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              color: 'var(--ink-primary)',
            }}
          >
            Welcome back
          </h1>
          <p className="text-sm" style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}>
            Sign in to your account
          </p>
        </div>

        {/* Form card */}
        <div
          className="p-6 rounded-2xl"
          style={{
            background: 'var(--surface-01)',
            border: '1px solid var(--surface-border-hi)',
            boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
          }}
        >
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                className="input"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="label" style={{ marginBottom: 0 }}>Password</label>
                <button
                  type="button"
                  className="text-xs transition-colors hover:text-amber-400"
                  style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  className="input pr-10"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors hover:text-white"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-lg w-full mt-2"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Signing in…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Sign in <ArrowRight size={14} />
                </span>
              )}
            </button>
          </form>

          <div className="mt-5 pt-5 text-center" style={{ borderTop: '1px solid var(--surface-border)' }}>
            <p className="text-xs" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
              No account yet?{' '}
              <Link
                href="/auth/signup"
                className="font-semibold transition-colors hover:text-amber-300"
                style={{ color: 'var(--c-amber)' }}
              >
                Join Creatively
              </Link>
            </p>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center mt-6 text-xs" style={{ color: 'var(--ink-ghost)', fontFamily: 'var(--font-sans)' }}>
          Built for South Africa's creative industry
        </p>
      </div>
    </div>
  )
}
