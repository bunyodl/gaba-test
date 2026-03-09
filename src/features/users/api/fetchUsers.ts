import type { UsersQuery } from '../model/query'
import type { UsersResponse } from '../model/user'
import { buildApiUrl } from '../../../shared/api/buildApiUrl'
import { requestJson } from '../../../shared/api/requestJson'

export function fetchUsers(query: UsersQuery, signal?: AbortSignal) {
  const url = buildApiUrl('/users', {
    limit: query.limit,
    skip: query.skip,
  })

  return requestJson<UsersResponse>(url, signal)
}
