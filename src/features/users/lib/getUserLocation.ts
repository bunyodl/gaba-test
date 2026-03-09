import type { User } from '../model/user'

export function getUserLocation(user: User) {
  return [user.address.city, user.address.country].filter(Boolean).join(', ')
}
