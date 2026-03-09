import './UsersCatalogPage.css'
import { useUsersCatalog } from '../model/useUsersCatalog'
import { UsersCatalogHero } from './UsersCatalogHero'
import { UsersCatalogSummary } from './UsersCatalogSummary'
import { UsersGrid } from './UsersGrid'

export function UsersCatalogPage() {
  const { error, isLoading, pagination, users } = useUsersCatalog()

  return (
    <main className="users-page">
      <UsersCatalogHero />

      <section className="users-page__panel">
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
        {!isLoading && !error && <UsersGrid users={users} />}
      </section>
    </main>
  )
}
