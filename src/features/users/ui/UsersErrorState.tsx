import './UsersFeedback.css'

interface UsersErrorStateProps {
  message: string
  onRetry: () => void
}

export function UsersErrorState(props: UsersErrorStateProps) {
  return (
    <div className="users-feedback users-feedback--error">
      <h2>Something went wrong</h2>
      <p>{props.message}</p>
      <button onClick={props.onRetry}>Try again</button>
    </div>
  )
}
