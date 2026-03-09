import './UserCard.css'
import { getUserFullName } from '../lib/getUserFullName'
import { getUserLocation } from '../lib/getUserLocation'
import type { User } from '../model/user'

interface UserCardProps {
  user: User
}

export function UserCard({ user }: UserCardProps) {
  return (
    <article className="user-card">
      <header className="user-card__header">
        <img
          className="user-card__image"
          src={user.image}
          alt={getUserFullName(user)}
        />
        <div className="user-card__intro">
          <p className="user-card__eyebrow">{user.company.department}</p>
          <h2>{getUserFullName(user)}</h2>
          <a className="user-card__email" href={`mailto:${user.email}`}>
            {user.email}
          </a>
        </div>
      </header>
      <div className="user-card__body">
        <p className="user-card__role">{user.company.title}</p>
        <p className="user-card__meta">{user.company.name}</p>
        <p className="user-card__meta">{getUserLocation(user)}</p>
        <p className="user-card__meta">{user.phone}</p>
      </div>
    </article>
  )
}
