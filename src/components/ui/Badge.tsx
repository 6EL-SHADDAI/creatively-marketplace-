import clsx from 'clsx'
type Variant = 'purple'|'teal'|'amber'|'coral'|'pink'|'neutral'
const styles: Record<Variant,string> = {
  purple:'chip-purple', teal:'chip-teal', amber:'chip-amber',
  coral:'chip-coral', pink:'chip-pink', neutral:'chip-neutral',
}
export default function Badge({ children, variant='purple', className }:{ children:React.ReactNode; variant?:Variant; className?:string }) {
  return <span className={clsx(styles[variant], className)}>{children}</span>
}
