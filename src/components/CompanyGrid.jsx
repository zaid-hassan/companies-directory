import { useCompanies } from "../context/CompanyContext";
import CompanyCard from "./CompanyCard";
import Loading from "./Loading";
import EmptyState from "./EmptyState";

function CompanyGrid() {
  const { loading, error, paginatedCompanies } = useCompanies();

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="bg-red-100 text-red-600 p-6 rounded-2xl text-center">
        Something went wrong.
      </div>
    );
  }

  if (paginatedCompanies.length === 0) {
    return <EmptyState />;
  }

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {paginatedCompanies.map((company) => (
        <CompanyCard key={company.id} company={company} />
      ))}
    </section>
  );
}

export default CompanyGrid;