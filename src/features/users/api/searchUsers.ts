import type { UsersQuery } from "../model/query";
import type { UsersResponse } from "../model/user";
import { getSkipFromPage } from "../model/query";
import { buildApiUrl } from "../../../shared/api/buildApiUrl";
import { requestJson } from "../../../shared/api/requestJson";

export function searchUsers(query: UsersQuery, signal?: AbortSignal) {
  const url = buildApiUrl("/users/search", {
    q: query.search.trim(),
    limit: query.limit,
    skip: getSkipFromPage(query.page, query.limit),
  });

  return requestJson<UsersResponse>(url, signal);
}
