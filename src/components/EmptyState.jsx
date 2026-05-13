import { FaSearch } from "react-icons/fa";

function EmptyState() {
  return (
    <div className="flex flex-col items-center rounded-[2rem] border border-dashed border-gray-300 bg-white p-14 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-blue-600">
        <FaSearch size={28} />
      </div>

      <h2 className="mb-3 text-3xl font-bold text-gray-900">
        No Companies Found
      </h2>

      <p className="max-w-md leading-relaxed text-gray-500">
        Try changing your search query, filters, or sorting options
        to find better results.
      </p>
    </div>
  );
}

export default EmptyState;