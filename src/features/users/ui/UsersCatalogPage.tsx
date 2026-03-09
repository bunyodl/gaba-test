import "./UsersCatalogPage.css";
import { env } from "../../../shared/config/env";
import { DEFAULT_USERS_QUERY } from "../model";

export function UsersCatalogPage() {
  return (
    <main className="users-page">
      <section className="users-page__hero">
        <p className="users-page__eyebrow">React + TypeScript test task</p>
        <h1>User Catalog</h1>
        <p className="users-page__text">
          Phases 1-3 are ready: app shell, folder structure, env config, and
          typed models for the upcoming API layer.
        </p>
      </section>

      <section className="users-page__panel">
        <h2>Next API setup</h2>
        <dl className="users-page__meta">
          <div>
            <dt>Base URL</dt>
            <dd>{env.apiUrl}</dd>
          </div>
          <div>
            <dt>Page size</dt>
            <dd>{DEFAULT_USERS_QUERY.limit}</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
