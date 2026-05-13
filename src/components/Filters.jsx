import { useCompanies } from "../context/CompanyContext";

function Filters() {
  const {
    searchTerm,
    setSearchTerm,
    selectedIndustry,
    setSelectedIndustry,
    selectedLocation,
    setSelectedLocation,
    sortOption,
    setSortOption,
    industries,
    locations,
  } = useCompanies();

  return (
    <section className="bg-white rounded-3xl shadow-sm p-6 mb-8 border border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <input
          type="text"
          placeholder="Search company..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border border-gray-200 rounded-2xl px-4 py-3 focus:border-blue-500"
        />

        <select
          value={selectedIndustry}
          onChange={(e) => setSelectedIndustry(e.target.value)}
          className="w-full border border-gray-200 rounded-2xl px-4 py-3 focus:border-blue-500 bg-white"
        >
          {industries.map((industry) => (
            <option key={industry} value={industry}>
              {industry}
            </option>
          ))}
        </select>

        <select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          className="w-full border border-gray-200 rounded-2xl px-4 py-3 focus:border-blue-500 bg-white"
        >
          {locations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="w-full border border-gray-200 rounded-2xl px-4 py-3 focus:border-blue-500 bg-white"
        >
          <option value="name-asc">Name A-Z</option>
          <option value="name-desc">Name Z-A</option>
          <option value="employees-high">Employees High-Low</option>
          <option value="employees-low">Employees Low-High</option>
        </select>
      </div>
    </section>
  );
}

export default Filters;