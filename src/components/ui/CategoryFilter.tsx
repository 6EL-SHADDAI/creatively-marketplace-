'use client'
import { CATEGORY_META } from '@/lib/data'

interface Props { categories: string[]; selected: string; onChange: (c: string) => void }

export default function CategoryFilter({ categories, selected, onChange }: Props) {
  return (
    <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
      {categories.map(cat => {
        const meta = CATEGORY_META[cat]
        const isSelected = selected === cat
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className="whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all flex-shrink-0"
            style={
              isSelected
                ? {
                    background: cat === 'All' ? 'var(--c-amber)' : (meta?.color || 'var(--c-amber)') + '18',
                    color: cat === 'All' ? '#0a0a0f' : (meta?.color || 'var(--c-amber)'),
                    borderColor: cat === 'All' ? 'transparent' : (meta?.color || 'var(--c-amber)') + '35',
                    fontWeight: 700,
                    fontFamily: 'var(--font-sans)',
                  }
                : {
                    background: 'transparent',
                    color: 'var(--ink-muted)',
                    borderColor: 'var(--surface-border)',
                    fontFamily: 'var(--font-sans)',
                  }
            }
          >
            {cat !== 'All' && <span className="mr-1">{meta?.emoji}</span>}{cat}
          </button>
        )
      })}
    </div>
  )
}
