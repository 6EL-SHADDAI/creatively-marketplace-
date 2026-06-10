import Link from 'next/link'
import { ArrowRight, Zap, Shield, Star, Users, CheckCircle } from 'lucide-react'
import MeshBackground from '@/components/ui/MeshBackground'
import LiveTicker from '@/components/ui/LiveTicker'

const DISCIPLINES = [
  { emoji:'🧍‍♀️', title:'Models',        desc:'Editorial, runway, commercial, UGC',  color:'#C44B97' },
  { emoji:'📸',   title:'Photographers', desc:'Lookbooks, campaigns, portraits',      color:'#E8920D' },
  { emoji:'💄',   title:'MUAs',          desc:'Editorial, bridal, TV/film, SFX',      color:'#D85A30' },
  { emoji:'👗',   title:'Stylists',      desc:'Fashion, hair, wardrobe, props',        color:'#BA7517' },
  { emoji:'🎬',   title:'Directors',     desc:'Creative, art, film, video',           color:'#1D9E75' },
  { emoji:'🎥',   title:'Videographers', desc:'Cinematic, social, weddings',          color:'#185FA5' },
  { emoji:'🎨',   title:'Designers',     desc:'Graphic, brand, digital, print',       color:'#7D3C98' },
  { emoji:'🏪',   title:'Brands',        desc:'Post jobs, find talent, get results',  color:'#A78BFA' },
]
const STATS = [
  { num:'2 400+', label:'Creatives' },
  { num:'380+',   label:'Verified brands' },
  { num:'6 100+', label:'Jobs posted' },
  { num:'4.9',    label:'Avg rating' },
]
const WHY = [
  { icon:Shield,      title:'Verified brands',      desc:'Every brand verified before posting. No ghost clients.',              color:'#1D9E75', bg:'rgba(29,158,117,0.1)' },
  { icon:Star,        title:'Ratings & reviews',    desc:'Both sides rate each booking. Real accountability built in.',         color:'#BA7517', bg:'rgba(186,117,23,0.1)' },
  { icon:Users,       title:'Direct messaging',     desc:'No middlemen. Creatives and brands talk directly.',                  color:'#A78BFA', bg:'rgba(124,58,237,0.1)' },
  { icon:CheckCircle, title:'Usage rights upfront', desc:'Declared on every listing. No surprises after the shoot.',           color:'#C44B97', bg:'rgba(196,75,151,0.1)' },
  { icon:Zap,         title:'AI profile matching',  desc:'Hugging Face AI scores your profile against every job you view.',    color:'#E8920D', bg:'rgba(124,58,237,0.08)'  },
  { icon:ArrowRight,  title:'Applicant pipeline',   desc:'Brands manage applicants in a kanban: Applied → Shortlisted → Booked.', color:'#D85A30', bg:'rgba(216,90,48,0.1)' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen relative" style={{ background: 'var(--canvas)' }}>
      <MeshBackground />

      {/* Nav */}
      <nav className="relative z-30 px-6 py-4 flex items-center justify-between sticky top-0"
        style={{ background: 'rgba(8,8,6,0.85)', backdropFilter: 'blur(24px)', borderBottom: '1px solid var(--surface-border)' }}>
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg,#F5A623,#E8920D)', boxShadow: '0 4px 12px rgba(245,166,35,0.4)' }}>
            <Zap size={14} className="text-white" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', letterSpacing: '-0.02em', color: 'var(--ink-primary)' }}>
            Creatively
          </span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          {[['Browse Jobs','/jobs'],['Find Talent','/explore'],['Post a Job','/post-job']].map(([l,h]) => (
            <Link key={h} href={h} className="text-sm transition-colors hover:text-white"
              style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>{l}</Link>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Link href="/auth/login"  className="btn btn-ghost btn-sm hidden sm:flex" style={{ fontFamily: 'var(--font-sans)' }}>Sign in</Link>
          <Link href="/auth/signup" className="btn btn-primary btn-sm" style={{ fontFamily: 'var(--font-sans)' }}>Get started</Link>
        </div>
      </nav>

      {/* Live ticker */}
      <div className="relative z-20"><LiveTicker /></div>

      {/* Hero */}
      <section className="relative z-10 px-6 pt-20 pb-24 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-xs font-medium"
            style={{ background: 'var(--c-violet-bg)', border: '1px solid rgba(124,58,237,0.2)', color: 'var(--c-violet-pale)', fontFamily: 'var(--font-sans)' }}>
            <Zap size={11} /> Africa's creative talent marketplace · AI-powered matching
          </div>
          <h1 className="mb-8" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem,8vw,5.5rem)', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.04em' }}>
            <span style={{ color: 'var(--ink-primary)' }}>Where creative</span><br />
            <span className="gradient-text">work gets done</span>
          </h1>
          <p className="text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
            style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}>
            Find talent. Find shoots. Get booked. AI matches your profile to every job — automatically.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <Link href="/jobs"         className="btn btn-primary btn-lg" style={{ fontFamily: 'var(--font-sans)' }}>Browse Jobs <ArrowRight size={18} /></Link>
            <Link href="/auth/signup"  className="btn btn-outline btn-lg" style={{ fontFamily: 'var(--font-sans)' }}>Join free</Link>
          </div>
          <p className="text-xs" style={{ color: 'var(--ink-ghost)', fontFamily: 'var(--font-sans)' }}>
            Free to join · No subscription · AI-powered matching
          </p>

          {/* Floating preview cards */}
          <div className="mt-16 max-w-2xl mx-auto relative">
            <div className="grid grid-cols-2 gap-3">
              {[
                { brand:'TF', color:'#A78BFA', title:'Editorial Model — Winter Campaign', rate:'R3 500', cat:'Modelling', catColor:'#C44B97', urgency:'Closes tonight', urgencyColor:'#E63535', applied:9 },
                { brand:'NS', color:'#1D9E75', title:'Lookbook Photographer',            rate:'R8 000', cat:'Photography',catColor:'#E8920D', urgency:'12 applied',     urgencyColor:'#BA7517', applied:12 },
                { brand:'MK', color:'#BA7517', title:'MUA for Music Video',              rate:'R5 200', cat:'MUA',        catColor:'#D85A30', urgency:'Just posted',    urgencyColor:'#2EC090', applied:1 },
                { brand:'UC', color:'#0F6E56', title:'Creative Director — Rebrand',      rate:'R25 000',cat:'Directing',  catColor:'#1D9E75', urgency:'2 days left',    urgencyColor:'#BA7517', applied:4 },
              ].map((card, i) => (
                <div key={i} className="glass p-4 text-left stagger-item" style={{ animationDelay: `${300 + i * 80}ms` }}>
                  <div className="h-px mb-3 opacity-60 rounded-full"
                    style={{ background: `linear-gradient(90deg,transparent,${card.catColor},transparent)` }} />
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-7 h-7 rounded-lg text-xs flex items-center justify-center flex-shrink-0"
                      style={{ background: card.color+'20', color: card.color, fontFamily: 'var(--font-display)', fontWeight: 700 }}>
                      {card.brand}
                    </div>
                    <p className="text-xs font-bold line-clamp-1" style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
                      {card.title}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="chip" style={{ background: card.catColor+'15', color: card.catColor, fontSize: '9px', padding: '1px 7px' }}>{card.cat}</span>
                      <span className="chip flex items-center gap-1" style={{ background: card.urgencyColor+'15', color: card.urgencyColor, fontSize: '9px', padding: '1px 7px' }}>
                        <span className="w-1 h-1 rounded-full blink" style={{ background: card.urgencyColor }} />
                        {card.urgency}
                      </span>
                    </div>
                    <span className="text-xs font-semibold" style={{ color: 'var(--ink-secondary)', fontFamily: 'var(--font-mono)' }}>{card.rate}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
              style={{ background: 'linear-gradient(transparent,var(--canvas))' }} />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 py-12"
        style={{ borderTop:'1px solid var(--surface-border)', borderBottom:'1px solid var(--surface-border)', background:'rgba(255,255,255,0.015)' }}>
        <div className="max-w-3xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((s,i) => (
            <div key={s.label} className="stagger-item" style={{ animationDelay:`${i*80}ms` }}>
              <div className="mb-1" style={{ fontFamily:'var(--font-display)', fontSize:'1.875rem', fontWeight:800, letterSpacing:'-0.04em', color:'var(--ink-primary)' }}>
                {s.num}{s.label === 'Avg rating' && <span style={{ color:'#BA7517', fontFamily:'var(--font-mono)' }}>★</span>}
              </div>
              <div className="text-xs" style={{ color:'var(--ink-muted)', fontFamily:'var(--font-sans)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Disciplines */}
      <section className="relative z-10 px-6 py-24 max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="section-eyebrow mb-3">Built for every discipline</p>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2.25rem', fontWeight:800, letterSpacing:'-0.04em', color:'var(--ink-primary)' }}>
            One platform, all creatives
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {DISCIPLINES.map((d,i) => (
            <div key={d.title} className="glass p-5 text-center cursor-pointer group stagger-item hover:-translate-y-1 transition-transform duration-200"
              style={{ animationDelay:`${i*50}ms` }}>
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-200">{d.emoji}</div>
              <h3 className="font-bold text-sm mb-1" style={{ color:'var(--ink-primary)', fontFamily:'var(--font-display)', letterSpacing:'-0.02em' }}>{d.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color:'var(--ink-muted)', fontFamily:'var(--font-sans)' }}>{d.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="relative z-10 px-6 py-24 max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="section-eyebrow mb-3">Why Creatively</p>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'2.25rem', fontWeight:800, letterSpacing:'-0.04em', color:'var(--ink-primary)' }}>
            Built for the industry
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {WHY.map((f,i) => (
            <div key={f.title} className="glass p-5 hover:-translate-y-1 transition-transform duration-200 stagger-item"
              style={{ animationDelay:`${i*60}ms` }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-4" style={{ background:f.bg }}>
                <f.icon size={18} style={{ color:f.color }} />
              </div>
              <h3 className="font-bold text-sm mb-2" style={{ color:'var(--ink-primary)', fontFamily:'var(--font-display)', letterSpacing:'-0.02em' }}>{f.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color:'var(--ink-muted)', fontFamily:'var(--font-sans)' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-6 py-24 text-center" style={{ borderTop:'1px solid var(--surface-border)' }}>
        <div className="max-w-xl mx-auto relative">
          <div className="absolute inset-0 pointer-events-none"
            style={{ background:'radial-gradient(ellipse 60% 40% at 50% 100%,rgba(124,58,237,0.15) 0%,transparent 70%)' }}/>
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background:'linear-gradient(135deg,#F5A623,#E8920D)', boxShadow:'0 8px 32px rgba(245,166,35,0.4)' }}>
              <Zap size={28} className="text-white" />
            </div>
            <h2 className="mb-4" style={{ fontFamily:'var(--font-display)', fontSize:'3rem', fontWeight:800, letterSpacing:'-0.04em', color:'var(--ink-primary)' }}>
              Ready to create?
            </h2>
            <p className="text-lg mb-8" style={{ color:'var(--ink-muted)', fontFamily:'var(--font-sans)' }}>
              Join thousands of creatives and brands already on Creatively.
            </p>
            <Link href="/auth/signup" className="btn btn-primary btn-lg inline-flex" style={{ fontFamily:'var(--font-sans)' }}>
              Get started free <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-8" style={{ borderTop:'1px solid var(--surface-border)' }}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md flex items-center justify-center" style={{ background:'linear-gradient(135deg,#F5A623,#E8920D)' }}>
              <Zap size={10} className="text-white" />
            </div>
            <span style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'0.875rem', color:'var(--ink-primary)' }}>Creatively</span>
          </div>
          <div className="flex gap-6 text-xs" style={{ color:'var(--ink-ghost)', fontFamily:'var(--font-sans)' }}>
            {[['Browse Jobs','/jobs'],['Find Talent','/explore'],['Post a Job','/post-job'],['Sign up','/auth/signup']].map(([l,h]) => (
              <Link key={h} href={h} className="hover:text-neutral-500 transition-colors">{l}</Link>
            ))}
          </div>
          <p className="text-xs" style={{ color:'var(--ink-ghost)', fontFamily:'var(--font-sans)' }}>© 2025 Creatively · Built in South Africa 🇿🇦</p>
        </div>
      </footer>
    </div>
  )
}
