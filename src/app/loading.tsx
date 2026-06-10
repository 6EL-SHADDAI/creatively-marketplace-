export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--canvas)' }}>
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 rounded-full animate-spin"
          style={{ borderColor: 'rgba(245,166,35,0.15)', borderTopColor: 'var(--c-amber)' }} />
        <p className="text-sm" style={{ color: 'var(--ink-ghost)', fontFamily: 'var(--font-mono)' }}>Loading...</p>
      </div>
    </div>
  )
}
