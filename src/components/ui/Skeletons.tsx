export function SkeletonJobCard() {
  return (
    <div className="card p-4 animate-pulse">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-neutral-100 flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-neutral-100 rounded w-3/4" />
          <div className="h-3 bg-neutral-100 rounded w-1/2" />
        </div>
      </div>
      <div className="flex gap-2 mb-3">
        <div className="h-5 w-20 bg-neutral-100 rounded-full" />
        <div className="h-5 w-14 bg-neutral-100 rounded-full" />
      </div>
      <div className="flex gap-4">
        <div className="h-3 w-24 bg-neutral-100 rounded" />
        <div className="h-3 w-20 bg-neutral-100 rounded" />
        <div className="h-3 w-16 bg-neutral-100 rounded" />
      </div>
    </div>
  )
}

export function SkeletonTalentCard() {
  return (
    <div className="card p-4 animate-pulse">
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 rounded-full bg-neutral-100 flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-neutral-100 rounded w-2/3" />
          <div className="h-3 bg-neutral-100 rounded w-1/3" />
          <div className="h-3 bg-neutral-100 rounded w-full" />
          <div className="h-3 bg-neutral-100 rounded w-4/5" />
          <div className="flex gap-2 mt-1">
            <div className="h-5 w-16 bg-neutral-100 rounded-full" />
            <div className="h-5 w-20 bg-neutral-100 rounded-full" />
            <div className="h-5 w-14 bg-neutral-100 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function SkeletonProfile() {
  return (
    <div className="card overflow-hidden animate-pulse mb-4">
      <div className="bg-neutral-200 h-48 p-6">
        <div className="w-20 h-20 rounded-full bg-neutral-300 mb-4" />
        <div className="h-5 bg-neutral-300 rounded w-40 mb-2" />
        <div className="h-3 bg-neutral-300 rounded w-28" />
      </div>
      <div className="grid grid-cols-3 divide-x divide-neutral-100">
        {[1,2,3].map(i => (
          <div key={i} className="py-4 flex flex-col items-center gap-2">
            <div className="h-5 w-10 bg-neutral-100 rounded" />
            <div className="h-3 w-14 bg-neutral-100 rounded" />
          </div>
        ))}
      </div>
    </div>
  )
}
