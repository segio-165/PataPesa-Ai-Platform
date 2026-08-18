import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function ProviderDashboard() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Provider Dashboard
          </h1>
          <p className="text-gray-500">
            Create and manage your professional profile on PataPesa-AI
          </p>
        </div>

        {/* Profile Form */}
        <div className="card card-body">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            📝 Provider Profile
          </h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label-field">Business Name *</label>
                <input type="text" className="input-field" placeholder="Your business name" />
              </div>
              <div>
                <label className="label-field">Category *</label>
                <select className="input-field">
                  <option value="">Select category</option>
                  <option value="sacco">SACCO</option>
                  <option value="bank">Bank</option>
                  <option value="auctioneer">Auctioneer</option>
                  <option value="auditor">Auditor</option>
                  <option value="loan_provider">Loan Provider</option>
                  <option value="financial_consultant">Financial Consultant</option>
                  <option value="insurance">Insurance</option>
                  <option value="investment_advisor">Investment Advisor</option>
                  <option value="tax_consultant">Tax Consultant</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="label-field">Description</label>
              <textarea className="input-field" rows={4} placeholder="Describe your services, expertise, and experience..." />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label-field">Location *</label>
                <input type="text" className="input-field" placeholder="e.g., Westlands, Nairobi" />
              </div>
              <div>
                <label className="label-field">County *</label>
                <select className="input-field">
                  <option value="">Select county</option>
                  <option>Nairobi</option>
                  <option>Mombasa</option>
                  <option>Kisumu</option>
                  <option>Nakuru</option>
                  <option>Eldoret</option>
                </select>
              </div>
            </div>

            <div>
              <label className="label-field">Services Offered</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                {[
                  "Savings Account", "Fixed Deposits", "Loans",
                  "Financial Advisory", "Audit Services", "Tax Filing",
                  "Insurance Products", "Investment Planning",
                ].map((service) => (
                  <label key={service} className="flex items-center gap-2 text-sm">
                    <input type="checkbox" className="rounded border-gray-300" />
                    {service}
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-semibold mb-4">🔐 Verification Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label-field">Licence Number</label>
                  <input type="text" className="input-field" placeholder="e.g., CBK/LIC/2024/001" />
                </div>
                <div>
                  <label className="label-field">Issuing Authority</label>
                  <select className="input-field">
                    <option value="">Select authority</option>
                    <option>Central Bank of Kenya (CBK)</option>
                    <option>SASRA</option>
                    <option>Capital Markets Authority (CMA)</option>
                    <option>Insurance Regulatory Authority (IRA)</option>
                    <option>Accounting and Auditing Oversight Board (AAOB)</option>
                    <option>Kenya Revenue Authority (KRA)</option>
                  </select>
                </div>
                <div>
                  <label className="label-field">Licence Expiry Date</label>
                  <input type="date" className="input-field" />
                </div>
                <div>
                  <label className="label-field">KRAP Registration</label>
                  <input type="text" className="input-field" placeholder="KRAP registration number" />
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-semibold mb-4">📎 Upload Documents</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
                  <div className="text-3xl mb-2">📄</div>
                  <p className="text-sm text-gray-500">Licence Document</p>
                  <p className="text-xs text-gray-400 mt-1">PDF, JPG or PNG (max 10MB)</p>
                </div>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
                  <div className="text-3xl mb-2">🪪</div>
                  <p className="text-sm text-gray-500">ID / Passport</p>
                  <p className="text-xs text-gray-400 mt-1">PDF, JPG or PNG (max 5MB)</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
              <button type="submit" className="btn-primary text-lg px-8">
                Submit for Verification
              </button>
              <p className="text-xs text-gray-500">
                Your profile will be reviewed by our team. Verification typically takes 2-5 business days.
              </p>
            </div>
          </form>
        </div>

        {/* Provider Analytics (placeholder) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {[
            { title: "Profile Views", value: "128", icon: "👁️", change: "+12%" },
            { title: "Rating", value: "4.6/5", icon: "⭐", change: "+0.2" },
            { title: "Trust Score", value: "85/100", icon: "📊", change: "+5" },
          ].map((stat) => (
            <div key={stat.title} className="card card-body">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{stat.icon}</span>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">{stat.change}</span>
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.title}</div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
