'use client'
import { useState } from 'react'
import AppShell from '@/components/layout/AppShell'
import { NOTIFICATIONS } from '@/lib/data'
import { useUser } from '@/context/UserContext'
import clsx from 'clsx'

const BRAND_NOTIFS = [
  { id:10, type:'application', title:'New applicant on Winter Campaign',  body:'Lerato Abrams applied to your Editorial Model listing.',    timestamp:'5m ago',    isRead:false, iconEmoji:'📩' },
  { id:11, type:'application', title:'3 new applicants this morning',     body:'Your Hair Stylist listing received 3 new applications.',    timestamp:'2h ago',    isRead:false, iconEmoji:'👥' },
  { id:12, type:'booking',     title:'Booking confirmed — Busi Khumalo',  body:'Busi confirmed the Hair Stylist campaign booking.',          timestamp:'Yesterday', isRead:true,  iconEmoji:'🎉' },
  { id:13, type:'message',     title:'New message from Sipho Dlamini',    body:'Sipho replied to your lookbook photographer enquiry.',       timestamp:'Yesterday', isRead:true,  iconEmoji:'💬' },
  { id:14, type:'job_match',   title:'Your listing expires in 3 days',   body:'Editorial Model — Winter Campaign expires 28 Jun. Renew to keep receiving applications.', timestamp:'2d ago', isRead:true, iconEmoji:'⏰' },
]

const TYPE_COLOR: Record<string, string> = {
  message:'var(--c-amber)', job_match:'var(--c-pink)', application:'var(--c-teal-light)', booking:'var(--c-amber)',
}

export default function NotificationsPage() {
  const { isCreative } = useUser()
  const base = isCreative ? NOTIFICATIONS : BRAND_NOTIFS
  const [notifs, setNotifs] = useState(base)
  const unread = notifs.filter(n => !n.isRead).length

  const markAll = () => setNotifs(p => p.map(n => ({ ...n, isRead: true })))
  const markOne = (id: number) => setNotifs(p => p.map(n => n.id === id ? { ...n, isRead: true } : n))

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto px-4 md:px-6 py-6 page-enter">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="section-eyebrow mb-1">Activity</p>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'1.75rem', fontWeight:800, letterSpacing:'-0.04em', color:'var(--ink-primary)' }}>
              Notifications
            </h1>
            {unread > 0 && <p className="text-sm mt-1" style={{ color:'var(--ink-muted)', fontFamily:'var(--font-sans)' }}>{unread} unread</p>}
          </div>
          {unread > 0 && (
            <button onClick={markAll} className="btn btn-outline btn-sm" style={{ fontFamily:'var(--font-sans)' }}>Mark all read</button>
          )}
        </div>

        <div className="space-y-2">
          {notifs.map((n, i) => {
            const col = TYPE_COLOR[n.type] || 'var(--ink-secondary)'
            return (
              <button key={n.id} onClick={() => markOne(n.id)}
                className={clsx('glass w-full p-4 flex items-start gap-4 text-left transition-all hover:-translate-y-0.5 stagger-item', !n.isRead && 'border-l-2')}
                style={{ animationDelay:`${i*50}ms`, ...(!n.isRead ? { borderLeftColor: col } : {}) }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: col.replace('var(', '').replace(')', '') + '15', fontSize:'18px' }}>
                  {n.iconEmoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={clsx('text-sm mb-0.5', n.isRead ? 'font-normal' : 'font-bold')}
                    style={{ color: n.isRead ? 'var(--ink-tertiary)' : 'var(--ink-primary)', fontFamily: n.isRead ? 'var(--font-sans)' : 'var(--font-display)', letterSpacing: n.isRead ? 'normal' : '-0.02em' }}>
                    {n.title}
                  </p>
                  <p className="text-xs leading-relaxed mb-1.5" style={{ color:'var(--ink-muted)', fontFamily:'var(--font-sans)' }}>{n.body}</p>
                  <p className="text-xs" style={{ color:'var(--ink-ghost)', fontFamily:'var(--font-mono)' }}>{n.timestamp}</p>
                </div>
                {!n.isRead && (
                  <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0 blink"
                    style={{ background: col }} />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </AppShell>
  )
}
