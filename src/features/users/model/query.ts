import type { UsersResponse } from './user'

export interface UsersQuery {
  limit: number
  skip: number
  search: string
}

export interface PaginationState {
  page: number
  total: number
  limit: number
}

export const DEFAULT_USERS_QUERY: UsersQuery = {
  limit: 10,
  skip: 0,
  search: '',
}

export function getPageFromSkip(skip: number, limit: number) {
  return Math.floor(skip / limit) + 1
}

export function getPaginationState(
  response: Pick<UsersResponse, 'skip' | 'limit' | 'total'>,
): PaginationState {
  return {
    page: getPageFromSkip(response.skip, response.limit),
    total: response.total,
    limit: response.limit,
  }
}
