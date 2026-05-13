import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Filters from "../components/Filters";
import CompanyGrid from "../components/CompanyGrid";
import Pagination from "../components/Pagination";

function Home() {
  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <Hero />
        <Filters />
        <CompanyGrid />
        <Pagination />
      </main>
    </div>
  );
}

export default Home;