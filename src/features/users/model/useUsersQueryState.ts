import { useCallback, useEffect, useState } from 'react'
import { DEFAULT_USERS_QUERY, readUsersQuery, writeUsersQuery } from './query'

function getUrlQuery() {
  if (typeof window === 'undefined') {
    return DEFAULT_USERS_QUERY
  }

  return readUsersQuery(window.location.search)
}

function syncUrlQuery(search: string, page: number, replace = false) {
  const url = new URL(window.location.href)
  const nextSearch = writeUsersQuery({ page, search })

  url.search = nextSearch

  if (replace) {
    window.history.replaceState(null, '', url)
    return
  }

  window.history.pushState(null, '', url)
}

export function useUsersQueryState(onBeforeChange: () => void) {
  const [query, setQuery] = useState(getUrlQuery)
  const [searchValue, setSearchValue] = useState(query.search)

  useEffect(() => {
    const handlePopState = () => {
      const nextQuery = getUrlQuery()

      onBeforeChange()
      setQuery(nextQuery)
      setSearchValue(nextQuery.search)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [onBeforeChange])

  const updateQuery = useCallback(
    (search: string, page: number, replace = false) => {
      onBeforeChange()
      syncUrlQuery(search, page, replace)
      setQuery(getUrlQuery())
    },
    [onBeforeChange],
  )

  const clearSearch = useCallback(() => {
    setSearchValue('')
    updateQuery('', DEFAULT_USERS_QUERY.page)
  }, [updateQuery])

  const goToPage = useCallback(
    (page: number) => updateQuery(query.search, page),
    [query.search, updateQuery],
  )

  const replacePage = useCallback(
    (page: number) => updateQuery(query.search, page, true),
    [query.search, updateQuery],
  )

  const submitSearch = useCallback(
    () => updateQuery(searchValue, DEFAULT_USERS_QUERY.page),
    [searchValue, updateQuery],
  )

  return {
    clearSearch,
    goToPage,
    query,
    replacePage,
    searchValue,
    setSearchValue,
    submitSearch,
  }
}
