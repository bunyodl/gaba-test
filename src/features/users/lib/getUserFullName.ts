import type { User } from '../model/user'

export function getUserFullName(user: User) {
  return [user.firstName, user.lastName].filter(Boolean).join(' ')
}
