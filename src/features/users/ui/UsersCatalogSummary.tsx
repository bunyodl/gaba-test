import './UsersCatalogSummary.css'

interface UsersCatalogSummaryProps {
  limit: number
  page: number
  total: number
  visibleCount: number
}

export function UsersCatalogSummary(props: UsersCatalogSummaryProps) {
  const items = [
    ['Visible', String(props.visibleCount)],
    ['Total', String(props.total)],
    ['Page', String(props.page)],
    ['Per page', String(props.limit)],
  ]

  return (
    <div className="users-page__summary">
      {items.map(([label, value]) => (
        <div key={label} className="users-page__summary-item">
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </div>
  )
}
