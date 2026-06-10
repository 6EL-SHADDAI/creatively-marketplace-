import Link from 'next/link'
import { MapPin, Star } from 'lucide-react'
import { TalentProfile } from '@/types'

interface Props { talent: TalentProfile; index?: number }

export default function TalentCard({ talent, index = 0 }: Props) {
  return (
    <Link href={`/explore/${talent.id}`} className="block stagger-item" style={{ animationDelay: `${index * 45}ms` }}>
      <div className="talent-card group">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-white text-sm font-bold"
              style={{
                background: `linear-gradient(135deg, ${talent.color}, ${talent.color}88)`,
                boxShadow: `0 4px 16px ${talent.color}35`,
                fontFamily: 'var(--font-display)',
              }}
            >
              {talent.initials}
            </div>
            {talent.isAvailable && (
              <div
                className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                style={{ background: 'var(--c-teal-light)', borderColor: 'var(--canvas)' }}
              />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-1">
              <div>
                <h3
                  className="text-sm font-bold transition-colors group-hover:text-amber-300"
                  style={{ color: 'var(--ink-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}
                >
                  {talent.name}
                </h3>
                <p className="text-xs font-semibold mt-0.5" style={{ color: talent.color, fontFamily: 'var(--font-sans)' }}>
                  {talent.role}
                </p>
              </div>
              {talent.dayRate && (
                <span
                  className="text-xs font-semibold flex-shrink-0 ml-2"
                  style={{ color: 'var(--c-amber)', fontFamily: 'var(--font-mono)' }}
                >
                  {talent.dayRate}<span style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-sans)', fontWeight: 400 }}>/day</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 mb-2.5" style={{ fontSize: '11px', color: 'var(--ink-muted)' }}>
              <span className="flex items-center gap-1" style={{ fontFamily: 'var(--font-sans)' }}>
                <MapPin size={10} />{talent.location}
              </span>
              <span className="flex items-center gap-1" style={{ color: 'var(--c-amber)', fontFamily: 'var(--font-mono)' }}>
                <Star size={10} fill="currentColor" />{talent.rating}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>{talent.bookings} bookings</span>
            </div>

            <p
              className="text-xs leading-relaxed mb-2.5 line-clamp-2"
              style={{ color: 'var(--ink-tertiary)', fontFamily: 'var(--font-sans)' }}
            >
              {talent.bio}
            </p>

            <div className="flex flex-wrap gap-1">
              {talent.skills.slice(0, 4).map(s => (
                <span key={s} className="chip-neutral" style={{ fontSize: '10px', padding: '2px 8px' }}>{s}</span>
              ))}
              {talent.skills.length > 4 && (
                <span className="chip-neutral" style={{ fontSize: '10px', padding: '2px 8px' }}>
                  +{talent.skills.length - 4}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
