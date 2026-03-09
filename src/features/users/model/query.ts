import type { UsersResponse } from "./user";

export interface UsersQuery {
  limit: number;
  page: number;
  search: string;
}

export interface PaginationState {
  page: number;
  total: number;
  limit: number;
  totalPages: number;
}

export const DEFAULT_USERS_QUERY: UsersQuery = {
  limit: 10,
  page: 1,
  search: "",
};

export function getPageFromSkip(skip: number, limit: number) {
  return Math.floor(skip / limit) + 1;
}

export function getSkipFromPage(page: number, limit: number) {
  return (page - 1) * limit;
}

export function readUsersQuery(search: string): UsersQuery {
  const params = new URLSearchParams(search);
  const page = Number(params.get("page"));

  return {
    limit: DEFAULT_USERS_QUERY.limit,
    page: Number.isInteger(page) && page > 0 ? page : DEFAULT_USERS_QUERY.page,
    search: params.get("q")?.trim() ?? DEFAULT_USERS_QUERY.search,
  };
}

export function writeUsersQuery(query: Pick<UsersQuery, "page" | "search">) {
  const params = new URLSearchParams();

  if (query.search.trim()) {
    params.set("q", query.search.trim());
  }

  if (query.page > 1) {
    params.set("page", String(query.page));
  }

  return params.toString();
}

export function getPaginationState(
  response: Pick<UsersResponse, "skip" | "limit" | "total">,
): PaginationState {
  const totalPages = Math.max(1, Math.ceil(response.total / response.limit));

  return {
    page: Math.min(getPageFromSkip(response.skip, response.limit), totalPages),
    total: response.total,
    limit: response.limit,
    totalPages,
  };
}
