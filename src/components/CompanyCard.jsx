import { FaBuilding, FaGlobe, FaLocationDot, FaUsers } from "react-icons/fa6";

function CompanyCard({ company }) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-200/60 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300/80 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]">
      <div>
        <div className="mb-6 flex items-start justify-between">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-b from-slate-800 to-slate-950 text-white shadow-md">
            <FaBuilding size={20} />
          </div>
          <span className="rounded-full border border-slate-100 bg-slate-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {company.industry}
          </span>
        </div>

        <h3 className="mb-2 text-xl font-bold tracking-tight text-slate-900">
          {company.name}
        </h3>
        <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-slate-500">
          {company.description}
        </p>

        <div className="mb-6 flex flex-wrap gap-4 border-t border-slate-100 pt-5">
          <div className="flex items-center gap-2 text-slate-600">
            <FaLocationDot className="text-slate-400" size={14} />
            <span className="text-sm font-medium">{company.location}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <FaUsers className="text-slate-400" size={14} />
            <span className="text-sm font-medium">{company.employees} <span className="text-slate-400">emp.</span></span>
          </div>
        </div>
      </div>

      {/* Dynamic Hover Button */}
      <a
        href={company.website}
        target="_blank"
        rel="noreferrer"
        className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-slate-50 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-md"
      >
        <FaGlobe className="text-lg opacity-70 transition-opacity group-hover:opacity-100" />
        Visit Website
      </a>
    </article>
  );
}

export default CompanyCard;