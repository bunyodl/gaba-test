import { useEffect, useState } from 'react'
import { loadUsers } from '../api/loadUsers'
import { DEFAULT_USERS_QUERY, getPaginationState } from './query'
import type { UsersResponse } from './user'

interface UsersCatalogState {
  error: string
  isLoading: boolean
  response: UsersResponse | null
}

export function useUsersCatalog() {
  const [query] = useState(DEFAULT_USERS_QUERY)
  const [state, setState] = useState<UsersCatalogState>({
    error: '',
    isLoading: true,
    response: null,
  })

  useEffect(() => {
    const controller = new AbortController()

    loadUsers(query, controller.signal)
      .then((response) => {
        if (controller.signal.aborted) {
          return
        }

        setState({
          error: '',
          isLoading: false,
          response,
        })
      })
      .catch((reason: unknown) => {
        if (controller.signal.aborted) {
          return
        }

        setState({
          error: reason instanceof Error ? reason.message : 'Failed to load users',
          isLoading: false,
          response: null,
        })
      })

    return () => controller.abort()
  }, [query])

  return {
    error: state.error,
    isLoading: state.isLoading,
    pagination: getPaginationState({
      limit: state.response?.limit ?? query.limit,
      skip: state.response?.skip ?? query.skip,
      total: state.response?.total ?? 0,
    }),
    users: state.response?.users ?? [],
  }
}
