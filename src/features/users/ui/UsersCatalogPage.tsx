import "./UsersCatalogPage.css";
import { useUsersCatalog } from "../model/useUsersCatalog";
import { UsersCatalogHero } from "./UsersCatalogHero";
import { UsersPagination } from "./UsersPagination";
import { UsersCatalogSummary } from "./UsersCatalogSummary";
import { UsersGrid } from "./UsersGrid";
import { UsersSearchForm } from "./UsersSearchForm";

export function UsersCatalogPage() {
  const {
    clearSearch,
    error,
    goToPage,
    isLoading,
    pagination,
    query,
    searchValue,
    setSearchValue,
    submitSearch,
    users,
  } = useUsersCatalog();

  const showEmpty = !isLoading && !error && users.length === 0;

  return (
    <main className="users-page">
      <UsersCatalogHero />

      <section className="users-page__panel">
        <UsersSearchForm
          isLoading={isLoading}
          onSearchChange={setSearchValue}
          onSearchClear={clearSearch}
          onSearchSubmit={submitSearch}
          searchValue={searchValue}
        />
        <UsersCatalogSummary
          limit={pagination.limit}
          page={pagination.page}
          total={pagination.total}
          visibleCount={users.length}
        />
        {isLoading && <p className="users-page__status">Loading users...</p>}
        {error && (
          <p className="users-page__status users-page__status--error">
            {error}
          </p>
        )}
        {showEmpty && (
          <p className="users-page__status">
            No users found for{" "}
            {query.search ? `"${query.search}"` : "this page"}.
          </p>
        )}
        {!isLoading && !error && users.length > 0 && (
          <UsersGrid users={users} />
        )}
        {!error && pagination.totalPages > 1 && (
          <UsersPagination
            currentPage={pagination.page}
            isLoading={isLoading}
            onPageChange={goToPage}
            totalPages={pagination.totalPages}
          />
        )}
      </section>
    </main>
  );
}
