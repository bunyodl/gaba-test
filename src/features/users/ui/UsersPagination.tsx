import './UsersPagination.css'

interface UsersPaginationProps {
  currentPage: number
  isLoading: boolean
  totalPages: number
  onPageChange: (page: number) => void
}

function getVisiblePages(currentPage: number, totalPages: number) {
  const start = Math.max(1, currentPage - 1)
  const end = Math.min(totalPages, currentPage + 1)

  return Array.from({ length: end - start + 1 }, (_, index) => start + index)
}

export function UsersPagination(props: UsersPaginationProps) {
  const pages = getVisiblePages(props.currentPage, props.totalPages)

  return (
    <nav className="users-pagination" aria-label="Users pagination">
      <button
        disabled={props.isLoading || props.currentPage === 1}
        onClick={() => props.onPageChange(props.currentPage - 1)}
      >
        Previous
      </button>
      {pages.map((page) => (
        <button
          key={page}
          disabled={props.isLoading}
          data-active={page === props.currentPage}
          onClick={() => props.onPageChange(page)}
        >
          {page}
        </button>
      ))}
      <button
        disabled={props.isLoading || props.currentPage === props.totalPages}
        onClick={() => props.onPageChange(props.currentPage + 1)}
      >
        Next
      </button>
    </nav>
  )
}
