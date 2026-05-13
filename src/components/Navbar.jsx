import { FaBuilding } from "react-icons/fa";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/50 bg-white/70 backdrop-blur-xl transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
            <FaBuilding size={16} />
          </div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900">
            Directory<span className="text-blue-600">.</span>
          </h1>
        </div>
        <div className="hidden md:block rounded-full bg-slate-100 px-4 py-1.5 text-xs font-semibold text-slate-600">
          v2.0 Production UI
        </div>
      </div>
    </header>
  );
}

export default Navbar;