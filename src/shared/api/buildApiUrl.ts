import { env } from '../config/env'

type QueryValue = number | string | undefined

export function buildApiUrl(
  pathname: string,
  params: Record<string, QueryValue>,
) {
  const url = new URL(pathname, env.apiUrl)

  Object.entries(params).forEach(([key, value]) => {
    if (value === '' || value === undefined) {
      return
    }

    url.searchParams.set(key, String(value))
  })

  return url.toString()
}
