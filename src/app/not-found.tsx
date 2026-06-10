import Link from 'next/link'
import MeshBackground from '@/components/ui/MeshBackground'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative" style={{ background: 'var(--canvas)' }}>
      <MeshBackground />
      <div className="relative z-10 text-center">
        <p className="mb-6" style={{ fontSize: '4rem' }}>✦</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '5rem', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--ink-primary)', lineHeight: 1 }}>
          404
        </h1>
        <p className="mt-3 mb-8" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
          This page doesn't exist yet.
        </p>
        <div className="flex gap-3 justify-center">
          <Link href="/"    className="btn btn-primary btn-md" style={{ fontFamily: 'var(--font-sans)' }}>Go home</Link>
          <Link href="/jobs" className="btn btn-outline btn-md" style={{ fontFamily: 'var(--font-sans)' }}>Browse jobs</Link>
        </div>
      </div>
    </div>
  )
}
