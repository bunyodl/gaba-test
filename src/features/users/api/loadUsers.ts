import type { UsersQuery } from '../model/query'
import { fetchUsers } from './fetchUsers'
import { searchUsers } from './searchUsers'

export function loadUsers(query: UsersQuery, signal?: AbortSignal) {
  if (query.search.trim()) {
    return searchUsers(query, signal)
  }

  return fetchUsers(query, signal)
}
