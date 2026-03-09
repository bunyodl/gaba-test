import { useEffect, useState } from "react";
import { loadUsers } from "../api/loadUsers";
import {
  DEFAULT_USERS_QUERY,
  getPaginationState,
  readUsersQuery,
  writeUsersQuery,
} from "./query";
import type { UsersResponse } from "./user";

interface UsersCatalogState {
  error: string;
  isLoading: boolean;
  response: UsersResponse | null;
}

function getUrlQuery() {
  if (typeof window === "undefined") {
    return DEFAULT_USERS_QUERY;
  }

  return readUsersQuery(window.location.search);
}

function syncUrlQuery(search: string, page: number, replace = false) {
  const url = new URL(window.location.href);
  const nextSearch = writeUsersQuery({ page, search });

  url.search = nextSearch;

  if (replace) {
    window.history.replaceState(null, "", url);
    return;
  }

  window.history.pushState(null, "", url);
}

export function useUsersCatalog() {
  const [query, setQuery] = useState(getUrlQuery);
  const [searchValue, setSearchValue] = useState(query.search);
  const [state, setState] = useState<UsersCatalogState>({
    error: "",
    isLoading: true,
    response: null,
  });

  useEffect(() => {
    const handlePopState = () => {
      const nextQuery = getUrlQuery();

      setQuery(nextQuery);
      setSearchValue(nextQuery.search);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    loadUsers(query, controller.signal)
      .then((response) => {
        if (controller.signal.aborted) {
          return;
        }

        const pagination = getPaginationState(response);

        if (query.page > pagination.totalPages) {
          syncUrlQuery(query.search, pagination.totalPages, true);
          setQuery(getUrlQuery());
          return;
        }

        setState({
          error: "",
          isLoading: false,
          response,
        });
      })
      .catch((reason: unknown) => {
        if (controller.signal.aborted) {
          return;
        }

        setState({
          error:
            reason instanceof Error ? reason.message : "Failed to load users",
          isLoading: false,
          response: null,
        });
      });

    return () => controller.abort();
  }, [query]);

  const submitSearch = () => {
    syncUrlQuery(searchValue, DEFAULT_USERS_QUERY.page);
    setQuery(getUrlQuery());
  };

  const clearSearch = () => {
    syncUrlQuery("", DEFAULT_USERS_QUERY.page);
    setSearchValue("");
    setQuery(getUrlQuery());
  };

  const goToPage = (page: number) => {
    syncUrlQuery(query.search, page);
    setQuery(getUrlQuery());
  };

  return {
    error: state.error,
    isLoading: state.isLoading,
    pagination: getPaginationState({
      limit: state.response?.limit ?? query.limit,
      skip: state.response?.skip ?? 0,
      total: state.response?.total ?? 0,
    }),
    query,
    searchValue,
    setSearchValue,
    submitSearch,
    clearSearch,
    goToPage,
    users: state.response?.users ?? [],
  };
}
