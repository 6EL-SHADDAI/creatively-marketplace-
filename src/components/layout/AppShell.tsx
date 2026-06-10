'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Briefcase, Compass, FileText, MessageCircle, User, Bell, Bookmark, LogOut, LayoutDashboard, PlusCircle, ArrowLeftRight, Sparkles } from 'lucide-react'
import clsx from 'clsx'
import { useUser } from '@/context/UserContext'

type NavItem = { href: string; label: string; mobileLabel: string; icon: React.ElementType; badge?: number }

const CREATIVE_NAV: NavItem[] = [
  { href: '/jobs',         label: 'Jobs',         mobileLabel: 'Jobs',    icon: Briefcase },
  { href: '/explore',      label: 'Explore',      mobileLabel: 'Explore', icon: Compass },
  { href: '/applications', label: 'Applications', mobileLabel: 'Applied', icon: FileText },
  { href: '/messages',     label: 'Messages',     mobileLabel: 'Chat',    icon: MessageCircle },
  { href: '/profile',      label: 'Profile',      mobileLabel: 'Me',      icon: User },
]

const BRAND_NAV: NavItem[] = [
  { href: '/brand/listings', label: 'My Listings', mobileLabel: 'Listings', icon: LayoutDashboard },
  { href: '/explore',        label: 'Find Talent', mobileLabel: 'Talent',   icon: Compass },
  { href: '/post-job',       label: 'Post a Job',  mobileLabel: 'Post',     icon: PlusCircle },
  { href: '/messages',       label: 'Messages',    mobileLabel: 'Chat',     icon: MessageCircle },
  { href: '/profile',        label: 'Profile',     mobileLabel: 'Me',       icon: User },
]

const CREATIVE_EXTRAS: NavItem[] = [
  { href: '/saved',         label: 'Saved Jobs',    mobileLabel: 'Saved',  icon: Bookmark },
  { href: '/notifications', label: 'Notifications', mobileLabel: 'Alerts', icon: Bell, badge: 3 },
]

const BRAND_EXTRAS: NavItem[] = [
  { href: '/notifications', label: 'Notifications', mobileLabel: 'Alerts', icon: Bell, badge: 2 },
]

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { role, setRole, isCreative, userName, userInitials, userLocation } = useUser()

  const navItems   = isCreative ? CREATIVE_NAV   : BRAND_NAV
  const extraItems = isCreative ? CREATIVE_EXTRAS : BRAND_EXTRAS
  const mobileItems = navItems

  const isActive = (href: string) =>
    href === '/post-job' ? pathname === href : pathname.startsWith(href)

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--canvas)' }}>

      {/* ── SIDEBAR ── */}
      <aside
        className="w-56 flex-shrink-0 fixed h-full hidden md:flex flex-col z-20"
        style={{
          background: 'var(--surface-01)',
          borderRight: '1px solid var(--surface-border)',
        }}
      >
        {/* Logo mark */}
        <div className="px-5 pt-6 pb-5" style={{ borderBottom: '1px solid var(--surface-border)' }}>
          <Link
            href={isCreative ? '/jobs' : '/brand/listings'}
            className="flex items-center gap-3 group"
          >
            {/* Wordmark with amber accent dot */}
            <div className="flex items-center gap-0.5">
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.1rem',
                  fontWeight: 800,
                  letterSpacing: '-0.04em',
                  color: 'var(--ink-primary)',
                  lineHeight: 1,
                }}
              >
                Creatively
              </span>
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0 self-start mt-0.5"
                style={{ background: 'var(--c-amber)' }}
              />
            </div>
          </Link>

          {/* Role badge — clean text, no pill */}
          <div className="flex items-center justify-between mt-3">
            <span
              className="text-xs font-medium"
              style={{
                color: isCreative ? 'var(--c-violet-light)' : 'var(--c-teal-light)',
                fontFamily: 'var(--font-sans)',
                letterSpacing: '0.02em',
              }}
            >
              {isCreative ? 'Creative' : 'Brand'} view
            </span>
            <button
              onClick={() => setRole(isCreative ? 'brand' : 'creative')}
              className="flex items-center gap-1 text-xs px-2 py-1 rounded transition-all hover:bg-white/5"
              style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}
              title="Switch view"
            >
              <ArrowLeftRight size={10} />
              <span>Switch</span>
            </button>
          </div>
        </div>

        {/* Main nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <div className="space-y-px mb-6">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} className={clsx('nav-link', isActive(href) && 'active')}>
                <Icon size={15} strokeWidth={2} style={{ flexShrink: 0 }} />
                <span>{label}</span>
              </Link>
            ))}
          </div>

          {/* Extras */}
          <div style={{ borderTop: '1px solid var(--surface-border)', paddingTop: '16px' }}>
            <p className="nav-section-label mb-3">More</p>
            <div className="space-y-px">
              {extraItems.map(({ href, label, icon: Icon, badge }) => (
                <Link key={href} href={href} className={clsx('nav-link', pathname === href && 'active')}>
                  <Icon size={15} strokeWidth={2} style={{ flexShrink: 0 }} />
                  <span>{label}</span>
                  {badge && badge > 0 && (
                    <span
                      className="ml-auto rounded-full w-4 h-4 flex items-center justify-center font-semibold relative flex-shrink-0"
                      style={{
                        background: 'var(--c-amber)',
                        color: '#0a0a0f',
                        fontSize: '9px',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      <span className="notif-pulse absolute inset-0 rounded-full" />
                      {badge}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* AI feature promo */}
          <div
            className="mt-6 p-3 rounded-xl"
            style={{
              background: 'linear-gradient(135deg, rgba(245,166,35,0.08), rgba(124,58,237,0.08))',
              border: '1px solid rgba(245,166,35,0.15)',
            }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles size={12} style={{ color: 'var(--c-amber)' }} />
              <span className="text-xs font-semibold" style={{ color: 'var(--c-amber)', fontFamily: 'var(--font-sans)' }}>
                AI Match
              </span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
              {isCreative
                ? 'Jobs matched to your portfolio and skills.'
                : 'Find talent that fits your brief automatically.'}
            </p>
          </div>
        </nav>

        {/* User footer */}
        <div className="px-3 py-3" style={{ borderTop: '1px solid var(--surface-border)' }}>
          <div className="flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-white/3 transition-colors group cursor-pointer">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
              style={{
                background: isCreative
                  ? 'linear-gradient(135deg, #A78BFA, #7C3AED)'
                  : 'linear-gradient(135deg, #34D399, #10B981)',
                fontFamily: 'var(--font-display)',
              }}
            >
              {userInitials}
            </div>
            <div className="flex-1 min-w-0">
              <p
                className="text-xs font-semibold truncate"
                style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-sans)' }}
              >
                {userName}
              </p>
              <p className="text-xs truncate" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)' }}>
                {userLocation}
              </p>
            </div>
            <LogOut
              size={13}
              className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
              style={{ color: 'var(--ink-muted)' }}
            />
          </div>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className="flex-1 md:ml-56 min-h-screen flex flex-col">

        {/* Mobile topbar */}
        <div
          className="md:hidden flex items-center justify-between px-4 py-3 sticky top-0 z-10"
          style={{
            background: 'rgba(9,9,15,0.95)',
            backdropFilter: 'blur(16px)',
            borderBottom: '1px solid var(--surface-border)',
          }}
        >
          <div className="flex items-center gap-1.5">
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1rem',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                color: 'var(--ink-primary)',
              }}
            >
              Creatively
            </span>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--c-amber)' }} />
            <span
              className="ml-1 text-xs px-1.5 py-0.5 rounded"
              style={{
                background: isCreative ? 'var(--c-violet-bg)' : 'var(--c-teal-bg)',
                color: isCreative ? 'var(--c-violet-light)' : 'var(--c-teal-light)',
                fontSize: '10px',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
              }}
            >
              {isCreative ? 'Creative' : 'Brand'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setRole(isCreative ? 'brand' : 'creative')}
              style={{ color: 'var(--ink-muted)' }}
            >
              <ArrowLeftRight size={15} />
            </button>
            <Link href="/notifications" className="relative">
              <Bell size={18} style={{ color: 'var(--ink-muted)' }} />
              <span
                className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full"
                style={{ background: 'var(--c-amber)' }}
              />
            </Link>
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
              style={{
                background: isCreative
                  ? 'linear-gradient(135deg, #A78BFA, #7C3AED)'
                  : 'linear-gradient(135deg, #34D399, #10B981)',
                fontFamily: 'var(--font-display)',
              }}
            >
              {userInitials}
            </div>
          </div>
        </div>

        <div className="flex-1 pb-20 md:pb-0">{children}</div>

        {/* Mobile bottom nav */}
        <nav
          className="md:hidden fixed bottom-0 left-0 right-0 flex z-20"
          style={{
            background: 'rgba(9,9,15,0.97)',
            backdropFilter: 'blur(20px)',
            borderTop: '1px solid var(--surface-border)',
          }}
        >
          {mobileItems.map(({ href, mobileLabel, icon: Icon }) => {
            const active = isActive(href)
            return (
              <Link
                key={href}
                href={href}
                className="flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors"
                style={{
                  color: active ? 'var(--c-amber)' : 'var(--ink-muted)',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                <Icon size={18} strokeWidth={active ? 2.2 : 1.8} />
                {mobileLabel}
              </Link>
            )
          })}
        </nav>
      </main>
    </div>
  )
}
