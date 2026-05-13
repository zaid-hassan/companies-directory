import { useCompanies } from "../context/CompanyContext";

function Pagination() {
  const {
    currentPage,
    setCurrentPage,
    totalPages,
    filteredCompanies,
  } = useCompanies();

  if (filteredCompanies.length === 0 || totalPages <= 1) {
    return null;
  }

  const pages = [...Array(totalPages)].map((_, index) => index + 1);

  return (
    <section className="flex justify-center mt-10">
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => setCurrentPage((prev) => prev - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 rounded-xl border border-gray-200 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-all"
        >
          Previous
        </button>

        {pages.map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`w-11 h-11 rounded-xl font-medium transition-all ${
              currentPage === page
                ? "bg-blue-600 text-white"
                : "bg-white border border-gray-200 hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 rounded-xl border border-gray-200 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-all"
        >
          Next
        </button>
      </div>
    </section>
  );
}

export default Pagination;