import './UsersFeedback.css'

export function UsersLoadingState() {
  return (
    <div className="users-feedback users-feedback--loading">
      <div className="users-feedback__skeleton" />
      <div className="users-feedback__skeleton" />
      <div className="users-feedback__skeleton" />
      <div className="users-feedback__skeleton" />
      <div className="users-feedback__skeleton" />
      <div className="users-feedback__skeleton" />
    </div>
  )
}
