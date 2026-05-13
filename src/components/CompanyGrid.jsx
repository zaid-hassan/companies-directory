import { useCompanies } from "../context/CompanyContext";
import CompanyCard from "./CompanyCard";
import Loading from "./Loading";
import EmptyState from "./EmptyState";

function CompanyGrid() {
  const { loading, error, paginatedCompanies } = useCompanies();

  if (loading) return <Loading />;

  if (error) {
    return (
      <div className="rounded-[2rem] border border-red-200 bg-red-50 p-8 text-center">
        <h2 className="mb-2 text-xl font-bold text-red-600">
          Something went wrong
        </h2>

        <p className="text-red-500">
          Please try refreshing the page.
        </p>
      </div>
    );
  }

  if (paginatedCompanies.length === 0) {
    return <EmptyState />;
  }

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 2xl:grid-cols-3">
      {paginatedCompanies.map((company) => (
        <CompanyCard key={company.id} company={company} />
      ))}
    </section>
  );
}

export default CompanyGrid;