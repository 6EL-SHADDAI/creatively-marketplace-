import clsx from 'clsx'

interface Props {
  initials: string
  color?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  rounded?: 'full' | 'xl' | '2xl'
  className?: string
}

const sizes = {
  sm:  'w-8 h-8 text-xs',
  md:  'w-10 h-10 text-sm',
  lg:  'w-14 h-14 text-base',
  xl:  'w-20 h-20 text-2xl',
}

export default function Avatar({ initials, color = '#E8920D', size = 'md', rounded = 'full', className }: Props) {
  const bg = color + '22'
  return (
    <div
      className={clsx('flex items-center justify-center font-semibold flex-shrink-0', sizes[size], `rounded-${rounded}`, className)}
      style={{ backgroundColor: bg, color }}
    >
      {initials}
    </div>
  )
}
