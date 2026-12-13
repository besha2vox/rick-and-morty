export function InfoList({ items, className = '' }: { items: [string, string][]; className?: string }) {
  return (
    <dl className={`space-y-1 text-sm ${className}`}>
      {items.map(([k, v]) => (
        <div key={k}>
          <dt className="inline font-medium">{k}: </dt>
          <dd className="inline">{v}</dd>
        </div>
      ))}
    </dl>
  )
}
