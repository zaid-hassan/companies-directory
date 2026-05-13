import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { useCompanies } from "../context/CompanyContext";

function Pagination() {
  const { currentPage, setCurrentPage, totalPages, filteredCompanies } = useCompanies();
  if (filteredCompanies.length === 0 || totalPages <= 1) return null;

  const pages = [...Array(totalPages)].map((_, index) => index + 1);

  return (
    <section className="mt-16 flex justify-center">
      <div className="flex items-center gap-1.5 rounded-2xl border border-slate-200/60 bg-white p-1.5 shadow-sm">
        <button onClick={() => setCurrentPage((prev) => prev - 1)} disabled={currentPage === 1} className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition-all hover:bg-slate-100 disabled:opacity-30">
          <FaChevronLeft size={14} />
        </button>
        {pages.map((page) => (
          <button key={page} onClick={() => setCurrentPage(page)} className={`h-10 min-w-[2.5rem] rounded-xl px-4 text-sm font-semibold transition-all ${currentPage === page ? "bg-blue-600 text-white shadow-md shadow-blue-500/20" : "text-slate-600 hover:bg-slate-100"}`}>
            {page}
          </button>
        ))}
        <button onClick={() => setCurrentPage((prev) => prev + 1)} disabled={currentPage === totalPages} className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition-all hover:bg-slate-100 disabled:opacity-30">
          <FaChevronRight size={14} />
        </button>
      </div>
    </section>
  );
}
export default Pagination;