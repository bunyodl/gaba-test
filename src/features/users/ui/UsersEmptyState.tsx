import './UsersFeedback.css'

interface UsersEmptyStateProps {
  query: string
  onClear: () => void
}

export function UsersEmptyState(props: UsersEmptyStateProps) {
  const message = props.query
    ? `No users found for "${props.query}".`
    : 'No users found on this page.'

  return (
    <div className="users-feedback">
      <h2>Nothing to show</h2>
      <p>{message}</p>
      {!!props.query && <button onClick={props.onClear}>Clear search</button>}
    </div>
  )
}
