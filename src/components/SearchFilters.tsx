"use client";

import { useState, useEffect } from "react";
import ProviderCard from "./ProviderCard";

const PROVIDER_CATEGORIES = [
  { value: "", label: "All Categories" },
  { value: "sacco", label: "SACCO" },
  { value: "bank", label: "Bank" },
  { value: "auctioneer", label: "Auctioneer" },
  { value: "auditor", label: "Auditor" },
  { value: "loan_provider", label: "Loan Provider" },
  { value: "financial_consultant", label: "Financial Consultant" },
  { value: "insurance", label: "Insurance" },
  { value: "investment_advisor", label: "Investment Advisor" },
  { value: "tax_consultant", label: "Tax Consultant" },
  { value: "other", label: "Other" },
];

const KENYAN_COUNTIES = [
  "", "Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Kikuyu",
  "Thika", "Kangema", "Malindi", "Nyeri", "Meru",
  "Kitale", "Garissa", "Kakamega", "Nanyuki", "Kericho", "Bungoma",
  "Kisii", "Narok", "Embu", "Machakos", "Kajiado", "Kiambu",
  "Uasin Gishu", "Bomet", "Trans Nzoia", "Vihiga", "Siaya",
  "Homa Bay", "Migori", "Nyamira", "Nandi",
];

export default function SearchFilters() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [county, setCounty] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState("trustScore");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const params = new URLSearchParams();
      if (query) params.set("q", query);
      if (category) params.set("category", category);
      if (county) params.set("county", county);
      if (verifiedOnly) params.set("verified", "true");
      params.set("sortBy", sortBy);

      const res = await fetch(`/api/providers/search?${params}`);
      const data = await res.json();
      setResults(data.providers || []);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadDefaults = async () => {
      try {
        const res = await fetch("/api/providers/search?limit=12");
        const data = await res.json();
        setResults(data.providers || []);
      } catch (error) {
        console.error("Load default error:", error);
      } finally {
        setHasLoaded(true);
      }
    };
    loadDefaults();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search Form */}
      <form onSubmit={handleSearch} className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Search providers</label>
            <input
              type="text"
              placeholder="Search by name, service, or location..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
              {PROVIDER_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">County</label>
            <select value={county} onChange={(e) => setCounty(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
              {KENYAN_COUNTIES.map((c) => (
                <option key={c} value={c}>{c || "All Counties"}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Sort By</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
              <option value="trustScore">Trust Score</option>
              <option value="rating">Rating</option>
              <option value="createdAt">Newest</option>
              <option value="name">Name</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={(e) => setVerifiedOnly(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded border-gray-300"
            />
            <span className="text-sm text-gray-700">Verified providers only</span>
          </label>
          <button type="submit" className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 px-4 rounded-lg transition-colors" disabled={loading}>
            {loading ? "Searching..." : "Search Providers"}
          </button>
        </div>
      </form>

      {/* Results */}
      {loading && (
        <div className="text-center py-12">
          <div className="inline-block w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
          <p className="text-gray-500 mt-3">Searching providers...</p>
        </div>
      )}

      {hasLoaded && !loading && results.length === 0 && (
        <div className="text-center py-12">
          <p className="text-5xl mb-3">🔍</p>
          <h3 className="text-lg font-semibold text-gray-900">No providers found</h3>
          <p className="text-gray-500 mt-1">Try adjusting your filters or search terms</p>
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((provider: any) => (
            <ProviderCard key={provider.id} provider={provider} />
          ))}
        </div>
      )}
    </div>
  );
}
