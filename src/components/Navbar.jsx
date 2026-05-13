import { FaBuilding } from "react-icons/fa";

function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 text-white p-3 rounded-xl">
            <FaBuilding size={20} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Companies Directory
            </h1>

            <p className="text-sm text-gray-500">
              Explore modern companies
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;