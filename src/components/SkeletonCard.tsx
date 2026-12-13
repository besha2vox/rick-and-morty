export function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-xl bg-surface shadow" data-testid="skeleton">
      <div className="aspect-square skeleton" />
      <div className="space-y-3 p-4">
        <div className="h-5 w-2/3 rounded skeleton" />
        <div className="h-4 w-1/3 rounded skeleton" />
        <div className="h-4 w-full rounded skeleton" />
        <div className="h-4 w-5/6 rounded skeleton" />
        <div className="h-9 rounded-lg skeleton" />
      </div>
    </div>
  )
}
