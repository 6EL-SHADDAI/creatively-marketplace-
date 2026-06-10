'use client'
import { useState, useCallback } from 'react'
import { Bookmark } from 'lucide-react'

interface Props {
  saved: boolean
  onToggle: () => void
  className?: string
}

export default function AnimatedBookmark({ saved, onToggle, className = '' }: Props) {
  const [animating, setAnimating] = useState(false)

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setAnimating(true)
    onToggle()
    setTimeout(() => setAnimating(false), 500)
  }, [onToggle])

  return (
    <button
      onClick={handleClick}
      className={`p-1.5 rounded-lg transition-colors ${className}`}
      style={{ color: saved ? '#9F9AEF' : '#3A3A38' }}
    >
      <Bookmark
        size={17}
        fill={saved ? 'currentColor' : 'none'}
        className={animating ? 'bookmark-animate' : ''}
        style={{ transition: 'fill 0.2s ease' }}
      />
    </button>
  )
}
