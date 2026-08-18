import Navbar from "@/components/Navbar";
import SearchFilters from "@/components/SearchFilters";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function UserDashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Page Header */}
      <div className="bg-blue-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold mb-1">Find Financial Providers</h1>
              <p className="text-blue-200 text-sm">
                Search verified SACCOs, banks, auditors, and financial professionals across Kenya
              </p>
            </div>
            <div className="flex gap-2">
              <Link href="/chat" className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-lg hover:bg-white/20 transition-colors text-sm">
                💬 Ask MONEYai
              </Link>
              <Link href="/login" className="btn-accent text-sm">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Notice */}
      <div className="bg-yellow-50 border-b border-yellow-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <p className="text-xs text-yellow-800 flex items-center gap-2">
            <span className="text-yellow-600">⚠️</span>
            <span>
              <strong>Safety First:</strong> Only engage with providers marked as &quot;Verified&quot; on our platform.
              Always verify licence details independently. Report suspicious activity immediately.
            </span>
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { label: "Total Providers", value: "500+", color: "text-blue-700" },
              { label: "Verified", value: "95%", color: "text-green-600" },
              { label: "Counties", value: "47", color: "text-purple-600" },
              { label: "Avg Trust Score", value: "82/100", color: "text-yellow-600" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search & Results */}
      <SearchFilters />

      <Footer />
    </div>
  );
}
