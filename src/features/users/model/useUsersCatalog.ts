import { useCallback, useEffect, useState } from 'react'
import { loadUsers } from '../api/loadUsers'
import { getPaginationState } from './query'
import { useUsersQueryState } from './useUsersQueryState'
import type { UsersResponse } from './user'

interface UsersCatalogState {
  error: string
  response: UsersResponse | null
}

export function useUsersCatalog() {
  const [isLoading, setIsLoading] = useState(true)
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState<UsersCatalogState>({
    error: '',
    response: null,
  })
  const startLoading = useCallback(() => setIsLoading(true), [])
  const {
    clearSearch,
    goToPage,
    query,
    replacePage,
    searchValue,
    setSearchValue,
    submitSearch,
  } = useUsersQueryState(startLoading)

  useEffect(() => {
    const controller = new AbortController()

    loadUsers(query, controller.signal)
      .then((response) => {
        if (controller.signal.aborted) {
          return
        }

        const pagination = getPaginationState(response)

        if (query.page > pagination.totalPages) {
          replacePage(pagination.totalPages)
          return
        }

        setState({
          error: '',
          response,
        })
        setIsLoading(false)
      })
      .catch((reason: unknown) => {
        if (controller.signal.aborted) {
          return
        }

        setState({
          error:
            reason instanceof Error ? reason.message : 'Failed to load users',
          response: null,
        })
        setIsLoading(false)
      })

    return () => controller.abort()
  }, [query, reloadKey, replacePage])

  return {
    clearSearch,
    error: state.error,
    goToPage,
    isLoading,
    pagination: getPaginationState({
      limit: state.response?.limit ?? query.limit,
      skip: state.response?.skip ?? 0,
      total: state.response?.total ?? 0,
    }),
    query,
    reload: () => {
      setIsLoading(true)
      setReloadKey((value) => value + 1)
    },
    searchValue,
    setSearchValue,
    submitSearch,
    users: state.response?.users ?? [],
  }
}
