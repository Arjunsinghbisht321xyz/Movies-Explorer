const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pageNumbers = [];

  // Show only 5 page numbers at a time
  const maxVisiblePages = 5;
  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex justify-center items-center gap-3 mt-12 mb-6">
      {/* Prev Button */}
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="px-4 py-2 rounded-lg bg-zinc-800 text-white hover:bg-zinc-700 transition disabled:opacity-40"
      >
        Prev
      </button>

      {/* Page Numbers */}
      {pageNumbers.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-4 py-2 rounded-lg transition ${
            currentPage === page
              ? "bg-blue-600 shadow-lg scale-105"
              : "bg-zinc-900 text-white hover:bg-zinc-700"
          }`}
        >
          {page}
        </button>
      ))}

      {/* Next Button */}
      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="px-4 py-2  text-white rounded-lg bg-zinc-800 hover:bg-zinc-700 transition disabled:opacity-40"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
