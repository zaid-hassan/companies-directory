import { FaBuilding, FaGlobe, FaLocationDot, FaUsers } from "react-icons/fa6";

function CompanyCard({ company }) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300">
      <div className="flex items-start justify-between mb-6">
        <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl">
          <FaBuilding size={24} />
        </div>

        <span className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full">
          {company.industry}
        </span>
      </div>

      <h3 className="text-2xl font-bold text-gray-900 mb-2">
        {company.name}
      </h3>

      <p className="text-gray-600 mb-6 leading-relaxed">
        {company.description}
      </p>

      <div className="space-y-4 mb-6">
        <div className="flex items-center gap-3 text-gray-700">
          <FaLocationDot className="text-blue-600" />
          <span>{company.location}</span>
        </div>

        <div className="flex items-center gap-3 text-gray-700">
          <FaUsers className="text-blue-600" />
          <span>{company.employees} Employees</span>
        </div>
      </div>

      <a
        href={company.website}
        target="_blank"
        rel="noreferrer"
        className="w-full bg-blue-600 hover:bg-blue-700 transition-all text-white py-3 rounded-2xl flex items-center justify-center gap-2 font-medium"
      >
        <FaGlobe />
        Visit Website
      </a>
    </div>
  );
}

export default CompanyCard;