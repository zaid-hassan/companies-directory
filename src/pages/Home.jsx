import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Filters from "../components/Filters";
import CompanyGrid from "../components/CompanyGrid";
import Pagination from "../components/Pagination";

function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-200 selection:text-blue-900">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <Hero />
        <Filters />
        <div className="mt-12">
          <CompanyGrid />
        </div>
        <Pagination />
      </main>
    </div>
  );
}

export default Home;