import type { User } from '../model/user'
import { UserCard } from './UserCard'

interface UsersGridProps {
  users: User[]
}

export function UsersGrid({ users }: UsersGridProps) {
  return (
    <div className="users-grid">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  )
}
