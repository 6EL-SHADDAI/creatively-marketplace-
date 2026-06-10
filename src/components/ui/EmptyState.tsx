import Link from 'next/link'
interface Props { emoji:string; title:string; description:string; actionLabel?:string; actionHref?:string }
export default function EmptyState({ emoji, title, description, actionLabel, actionHref }:Props) {
  return (
    <div className="surface p-16 text-center animate-fade-in">
      <p className="text-5xl mb-4">{emoji}</p>
      <p className="font-semibold text-white text-lg mb-2">{title}</p>
      <p className="text-sm text-neutral-500 mb-6 max-w-xs mx-auto leading-relaxed">{description}</p>
      {actionLabel && actionHref && <Link href={actionHref} className="btn btn-primary btn-md">{actionLabel}</Link>}
    </div>
  )
}
