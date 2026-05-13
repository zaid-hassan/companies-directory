import { createContext, useContext, useEffect, useMemo, useState } from "react";
import companiesData from "../data/companies";

const CompanyContext = createContext();

export const CompanyProvider = ({ children }) => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [sortOption, setSortOption] = useState("name-asc");

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 800));

        setCompanies(companiesData);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedIndustry, selectedLocation]);

  const filteredCompanies = useMemo(() => {
    let filtered = [...companies];

    filtered = filtered.filter((company) =>
      company.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (selectedIndustry !== "All") {
      filtered = filtered.filter(
        (company) => company.industry === selectedIndustry
      );
    }

    if (selectedLocation !== "All") {
      filtered = filtered.filter(
        (company) => company.location === selectedLocation
      );
    }

    switch (sortOption) {
      case "name-asc":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "name-desc":
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;

      case "employees-high":
        filtered.sort((a, b) => b.employees - a.employees);
        break;

      case "employees-low":
        filtered.sort((a, b) => a.employees - b.employees);
        break;

      default:
        break;
    }

    return filtered;
  }, [
    companies,
    searchTerm,
    selectedIndustry,
    selectedLocation,
    sortOption,
  ]);

  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);

  const paginatedCompanies = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;

    return filteredCompanies.slice(
      startIndex,
      startIndex + itemsPerPage
    );
  }, [filteredCompanies, currentPage]);

  const industries = [
    "All",
    ...new Set(companies.map((company) => company.industry)),
  ];

  const locations = [
    "All",
    ...new Set(companies.map((company) => company.location)),
  ];

  return (
    <CompanyContext.Provider
      value={{
        companies,
        loading,
        error,
        searchTerm,
        setSearchTerm,
        selectedIndustry,
        setSelectedIndustry,
        selectedLocation,
        setSelectedLocation,
        sortOption,
        setSortOption,
        currentPage,
        setCurrentPage,
        totalPages,
        industries,
        locations,
        filteredCompanies,
        paginatedCompanies,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
};

export const useCompanies = () => useContext(CompanyContext);