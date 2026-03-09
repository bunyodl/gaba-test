import "./UsersSearchForm.css";

interface UsersSearchFormProps {
  isLoading: boolean;
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  onSearchClear: () => void;
}

export function UsersSearchForm(props: UsersSearchFormProps) {
  return (
    <form
      className="users-search"
      action={props.onSearchSubmit}
    >
      <input
        value={props.searchValue}
        onChange={({ currentTarget }) =>
          props.onSearchChange(currentTarget.value)
        }
        className="users-search__input"
        placeholder="Search users by name"
        type="search"
      />
      <button
        disabled={props.isLoading}
        className="users-search__button"
      >
        Search
      </button>
      <button
        type="button"
        disabled={props.isLoading}
        className="users-search__button users-search__button--ghost"
        onClick={props.onSearchClear}
      >
        Clear
      </button>
    </form>
  );
}
