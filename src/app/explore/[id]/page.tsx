'use client'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, MapPin, Star, MessageCircle, Instagram, ExternalLink } from 'lucide-react'
import AppShell from '@/components/layout/AppShell'
import { TALENT_PROFILES } from '@/lib/data'
import Link from 'next/link'
import { useUser } from '@/context/UserContext'

export default function TalentDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { isBrand } = useUser()
  const talent = TALENT_PROFILES.find(t => t.id === Number(params.id))
  if (!talent) return <AppShell><div className="p-8 text-center" style={{ color:'var(--ink-muted)' }}>Not found.</div></AppShell>

  const portfolioColors = talent.portfolioColors || ['#1a1640','#0f2e1e','#2d1020','#2d1f05','#1a1640','#0f2e1e']

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 page-enter">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-sm mb-6 hover:text-white transition-colors" style={{ color:'var(--ink-muted)', fontFamily:'var(--font-sans)' }}>
          <ArrowLeft size={15}/> Back
        </button>

        {/* Hero */}
        <div className="relative rounded-3xl overflow-hidden mb-4"
          style={{ border:'1px solid var(--surface-border)' }}>
          <div className="absolute inset-0" style={{ background:`linear-gradient(145deg,${talent.color}18 0%,#080808 60%)` }} />
          <div className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
            style={{ background:`radial-gradient(circle,${talent.color}25 0%,transparent 65%)`, filter:'blur(40px)' }} />
          <div className="h-px" style={{ background:`linear-gradient(90deg,transparent,${talent.color},transparent)` }} />

          <div className="relative p-6">
            <div className="flex items-start gap-5 mb-5">
              <div className="relative flex-shrink-0">
                <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-white text-3xl"
                  style={{ background:`linear-gradient(135deg,${talent.color},${talent.color}88)`, boxShadow:`0 12px 40px ${talent.color}40`, fontFamily:'var(--font-display)', fontWeight:800 }}>
                  {talent.initials}
                </div>
                {talent.isAvailable && (
                  <div className="absolute -bottom-1.5 -right-1.5 flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{ background:'rgba(46,192,144,0.15)', border:'1px solid rgba(46,192,144,0.3)', color:'var(--c-teal-light)', fontFamily:'var(--font-sans)' }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background:'var(--c-teal-light)' }} />
                    Available
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0 pb-1">
                <h1 className="mb-1 tracking-tight" style={{ fontFamily:'var(--font-display)', fontSize:'1.5rem', fontWeight:800, letterSpacing:'-0.04em', color:'var(--ink-primary)' }}>
                  {talent.name}
                </h1>
                <p className="text-sm font-semibold mb-1" style={{ color:talent.color, fontFamily:'var(--font-sans)' }}>{talent.role}</p>
                <p className="flex items-center gap-1 text-xs mb-1.5" style={{ color:'var(--ink-muted)', fontFamily:'var(--font-sans)' }}><MapPin size={10}/>{talent.location}</p>
                {talent.instagram && (
                  <p className="flex items-center gap-1 text-xs" style={{ color:'var(--ink-muted)', fontFamily:'var(--font-sans)' }}><Instagram size={10}/>{talent.instagram}</p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {talent.categories.map(c => (
                <span key={c} className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{ background:'rgba(255,255,255,0.06)', color:'rgba(255,255,255,0.5)', border:'1px solid rgba(255,255,255,0.1)', fontFamily:'var(--font-sans)' }}>
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="relative grid grid-cols-3" style={{ borderTop:'1px solid var(--surface-border)' }}>
            {[
              { label:'Bookings', value:String(talent.bookings), mono:true },
              { label:'Rating',   value:String(talent.rating),  mono:true, star:true },
              { label:'Day rate', value:talent.dayRate || 'Negotiable', mono:true },
            ].map((s, i) => (
              <div key={s.label} className="py-4 text-center"
                style={{ borderRight: i < 2 ? '1px solid var(--surface-border)' : 'none' }}>
                {s.star ? (
                  <div className="text-xl font-bold flex items-center justify-center gap-1 mb-0.5"
                    style={{ color:'var(--ink-primary)', fontFamily:'var(--font-mono)' }}>
                    <Star size={14} fill="#BA7517" style={{ color:'#BA7517' }} />{s.value}
                  </div>
                ) : (
                  <div className="text-xl font-bold mb-0.5"
                    style={{ color:'var(--ink-primary)', fontFamily:'var(--font-mono)' }}>
                    {s.value}
                  </div>
                )}
                <div className="text-xs" style={{ color:'rgba(255,255,255,0.25)', fontFamily:'var(--font-sans)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* About */}
        <div className="glass p-5 mb-3">
          <h2 className="text-sm font-bold mb-3" style={{ color:'var(--ink-primary)', fontFamily:'var(--font-display)', letterSpacing:'-0.02em' }}>About</h2>
          <p className="text-sm leading-relaxed" style={{ color:'var(--ink-tertiary)', fontFamily:'var(--font-sans)', lineHeight:'1.75' }}>{talent.bio}</p>
        </div>

        {/* Portfolio */}
        <div className="glass p-5 mb-3">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold" style={{ color:'var(--ink-primary)', fontFamily:'var(--font-display)', letterSpacing:'-0.02em' }}>Portfolio</h2>
            <button className="flex items-center gap-1 text-xs hover:text-white transition-colors" style={{ color:'var(--ink-muted)', fontFamily:'var(--font-sans)' }}>
              <ExternalLink size={11}/> View all
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {portfolioColors.map((color, i) => (
              <div key={i} className="aspect-square rounded-xl cursor-pointer hover:opacity-75 transition-all duration-200 hover:scale-95 flex items-center justify-center relative overflow-hidden"
                style={{ background:color, border:'1px solid rgba(255,255,255,0.05)' }}>
                {i === 5 && (
                  <div className="text-center">
                    <span className="text-sm font-bold block" style={{ color:'var(--ink-muted)', fontFamily:'var(--font-mono)' }}>+12</span>
                    <span className="text-xs" style={{ color:'var(--ink-ghost)', fontFamily:'var(--font-sans)' }}>more</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="glass p-5 mb-6">
          <h2 className="text-sm font-bold mb-3" style={{ color:'var(--ink-primary)', fontFamily:'var(--font-display)', letterSpacing:'-0.02em' }}>Skills</h2>
          <div className="flex flex-wrap gap-2">
            {talent.skills.map(s => <span key={s} className="chip-purple">{s}</span>)}
          </div>
        </div>

        {/* CTA */}
        {isBrand ? (
          <div className="flex gap-3">
            <Link href="/messages" className="btn btn-primary btn-lg flex-1" style={{ fontFamily:'var(--font-sans)' }}>
              <MessageCircle size={17}/> Message {talent.name.split(' ')[0]}
            </Link>
            <Link href="/brand/listings" className="btn btn-outline btn-lg" style={{ fontFamily:'var(--font-sans)' }}>
              My listings
            </Link>
          </div>
        ) : (
          <Link href="/messages" className="btn btn-outline btn-lg w-full" style={{ fontFamily:'var(--font-sans)' }}>
            <MessageCircle size={17}/> Send a message
          </Link>
        )}
      </div>
    </AppShell>
  )
}
