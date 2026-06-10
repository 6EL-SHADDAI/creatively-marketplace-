'use client'

interface TickerItem {
  type: 'posted' | 'hot' | 'urgent' | 'booked' | 'info'
  text: string
  meta?: string
}

const ITEMS: TickerItem[] = [
  { type: 'posted',  text: 'Editorial Model — Winter Campaign',        meta: 'Just posted' },
  { type: 'hot',     text: '12 people applied to Lookbook Photographer', meta: '1h ago' },
  { type: 'urgent',  text: 'Graphic Designer — Campaign Assets',        meta: 'Closes tonight' },
  { type: 'booked',  text: 'Amara Okafor just confirmed a booking',      meta: '4m ago' },
  { type: 'posted',  text: 'Portrait Photographer — Corporate Headshots', meta: 'Just posted' },
  { type: 'hot',     text: '6 MUA jobs posted in Johannesburg this week', meta: 'This week' },
  { type: 'urgent',  text: 'Runway Model — Fashion Week',               meta: 'Closes tonight' },
  { type: 'info',    text: 'New verified brand: Ubuntu Collective',       meta: '' },
  { type: 'booked',  text: 'Sipho Dlamini booked for lookbook shoot',    meta: '22m ago' },
  { type: 'hot',     text: 'UGC videography gigs up 32% this month',     meta: 'Trending' },
]

const TYPE_CONFIG = {
  posted:  { color: 'var(--c-teal-light)',    label: 'Just posted', dot: '#34D399' },
  hot:     { color: 'var(--c-amber-bright)',  label: 'Hot',         dot: 'var(--c-amber)' },
  urgent:  { color: 'var(--c-urgent)',         label: 'Closing',     dot: 'var(--c-urgent)' },
  booked:  { color: 'var(--c-violet-pale)',  label: 'Booked',      dot: 'var(--c-violet-light)' },
  info:    { color: 'var(--ink-secondary)',    label: 'Update',      dot: 'var(--ink-muted)' },
}

export default function LiveTicker() {
  const doubled = [...ITEMS, ...ITEMS]

  return (
    <div className="w-full overflow-hidden border-y"
      style={{ borderColor: 'rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.015)', backdropFilter: 'blur(10px)' }}>

      {/* Left urgency flag */}
      <div className="flex items-center">
        <div className="flex-shrink-0 flex items-center gap-2 px-4 py-2.5 border-r"
          style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(230,53,53,0.08)' }}>
          <span className="w-1.5 h-1.5 rounded-full blink" style={{ background: 'var(--c-urgent)' }} />
          <span className="text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'var(--c-urgent)', fontFamily: 'var(--font-mono)', fontSize: '10px' }}>
            Live
          </span>
        </div>

        {/* Scrolling track */}
        <div className="flex-1 overflow-hidden">
          <div className="ticker-track py-2.5">
            {doubled.map((item, i) => {
              const cfg = TYPE_CONFIG[item.type]
              return (
                <div key={i} className="flex items-center gap-2 px-6 flex-shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: cfg.dot }} />
                  <span className="text-xs font-medium whitespace-nowrap"
                    style={{ color: cfg.color, fontFamily: 'var(--font-sans)' }}>
                    {item.text}
                  </span>
                  {item.meta && (
                    <span className="text-xs whitespace-nowrap"
                      style={{ color: 'var(--ink-ghost)', fontFamily: 'var(--font-mono)' }}>
                      {item.meta}
                    </span>
                  )}
                  <span className="ml-6" style={{ color: 'rgba(255,255,255,0.07)', fontFamily: 'var(--font-mono)' }}>·</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
