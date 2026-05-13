import { FaMagnifyingGlass } from "react-icons/fa6";
import { useCompanies } from "../context/CompanyContext";

function Filters() {
  const {
    searchTerm, setSearchTerm, selectedIndustry, setSelectedIndustry,
    selectedLocation, setSelectedLocation, sortOption, setSortOption,
    industries, locations,
  } = useCompanies();

  return (
    <section className="relative z-20 mx-auto -mt-16 max-w-5xl rounded-[2rem] border border-slate-200/60 bg-white/90 p-3 shadow-2xl shadow-slate-200/40 backdrop-blur-xl sm:p-4">
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        
        {/* Search Bar */}
        <div className="relative lg:col-span-4">
          <FaMagnifyingGlass className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search companies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-14 w-full rounded-2xl border-none bg-slate-100/50 pl-12 pr-4 text-sm font-medium text-slate-900 outline-none transition-all placeholder:text-slate-500 hover:bg-slate-100 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Dropdowns */}
        {[
          { value: selectedIndustry, setter: setSelectedIndustry, options: industries, span: "lg:col-span-3" },
          { value: selectedLocation, setter: setSelectedLocation, options: locations, span: "lg:col-span-3" },
        ].map((dropdown, idx) => (
          <select
            key={idx}
            value={dropdown.value}
            onChange={(e) => dropdown.setter(e.target.value)}
            className={`h-14 cursor-pointer appearance-none rounded-2xl border-none bg-slate-100/50 px-5 text-sm font-medium text-slate-700 outline-none transition-all hover:bg-slate-100 focus:bg-white focus:ring-2 focus:ring-blue-500/20 ${dropdown.span}`}
          >
            {dropdown.options.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        ))}

        {/* Sort */}
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="h-14 cursor-pointer appearance-none rounded-2xl border-none bg-slate-100/50 px-5 text-sm font-medium text-slate-700 outline-none transition-all hover:bg-slate-100 focus:bg-white focus:ring-2 focus:ring-blue-500/20 lg:col-span-2"
        >
          <option value="name-asc">A-Z</option>
          <option value="name-desc">Z-A</option>
          <option value="employees-high">Size (Large)</option>
          <option value="employees-low">Size (Small)</option>
        </select>
      </div>
    </section>
  );
}

export default Filters;