import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 bg-white border-r border-gray-200 p-4 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="mb-6 px-2">
            <div className="w-10 h-10 hero-gradient rounded-xl flex items-center justify-center mb-2">
              <span className="text-white font-bold">A</span>
            </div>
            <h2 className="font-bold text-gray-900">Admin Panel</h2>
            <p className="text-xs text-gray-500">Moderation & Security</p>
          </div>

          <nav className="space-y-1">
            {[
              { icon: "📊", label: "Dashboard", active: true },
              { icon: "👥", label: "Users", href: "#" },
              { icon: "🏢", label: "Providers", href: "#" },
              { icon: "✅", label: "Verifications", href: "#" },
              { icon: "🚨", label: "Scam Reports", href: "#" },
              { icon: "⚖️", label: "Disputes", href: "#" },
              { icon: "📝", label: "Reviews", href: "#" },
              { icon: "📋", label: "Audit Logs", href: "#" },
              { icon: "🔔", label: "Notifications", href: "#" },
              { icon: "⚙️", label: "Settings", href: "#" },
            ].map((item) => (
              <div key={item.label} className={`sidebar-item ${item.active ? "sidebar-item-active" : ""}`}>
                <span>{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </nav>

          <div className="mt-8 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
            <h4 className="text-sm font-semibold text-yellow-800 mb-2">🛡️ Security Status</h4>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between"><span>Rate Limiting</span><span className="text-green-600">Active</span></div>
              <div className="flex justify-between"><span>Fraud Detection</span><span className="text-green-600">Active</span></div>
              <div className="flex justify-between"><span>Content Filter</span><span className="text-green-600">Active</span></div>
              <div className="flex justify-between"><span>AI Safety</span><span className="text-green-600">Active</span></div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-500 text-sm">Monitor and manage PataPesa-AI platform</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-sm text-green-600 font-medium">System Operational</span>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Users", value: "1,247", icon: "👥", change: "+12%", color: "bg-blue-50 border-blue-200" },
              { label: "Verified Providers", value: "423", icon: "🏢", change: "+8%", color: "bg-green-50 border-green-200" },
              { label: "Open Reports", value: "14", icon: "🚨", change: "-3%", color: "bg-red-50 border-red-200" },
              { label: "Pending Reviews", value: "37", icon: "📝", change: "+5", color: "bg-yellow-50 border-yellow-200" },
            ].map((stat) => (
              <div key={stat.label} className={`card p-5 border ${stat.color.split(" ")[1]}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className="text-3xl">{stat.icon}</div>
                </div>
                <div className="mt-2">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded ${stat.change.startsWith("+") ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Pending Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Pending Verifications */}
            <div className="card">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="font-bold text-gray-900">📋 Pending Verifications</h2>
                <span className="badge badge-pending">8 pending</span>
              </div>
              <div className="divide-y divide-gray-100">
                {[
                  { name: "Nairobi SACCO Ltd", type: "SACCO", status: "pending", docs: "3/4" },
                  { name: "Mombasa Financial", type: "Bank", status: "pending", docs: "2/4" },
                  { name: "Kenya Audit Firm", type: "Auditor", status: "pending", docs: "4/4" },
                  { name: "Coast Loan Services", type: "Loan", status: "pending", docs: "1/4" },
                ].map((item, i) => (
                  <div key={i} className="px-6 py-3 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.type} • {item.docs} docs uploaded</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded hover:bg-green-200">Approve</button>
                      <button className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200">Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Open Scam Reports */}
            <div className="card">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="font-bold text-gray-900">🚨 Open Scam Reports</h2>
                <span className="badge badge-rejected">5 open</span>
              </div>
              <div className="divide-y divide-gray-100">
                {[
                  { type: "Fraud", target: "QuickCash Ltd", date: "2 hours ago", severity: "high" },
                  { type: "Impersonation", target: "Fake SACCO Kenya", date: "5 hours ago", severity: "critical" },
                  { type: "Unlicensed", target: "Easy Loans MK", date: "1 day ago", severity: "medium" },
                  { type: "Fake Reviews", target: "TrustPay Service", date: "2 days ago", severity: "medium" },
                ].map((item, i) => (
                  <div key={i} className="px-6 py-3 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="badge" style={{
                          backgroundColor: item.severity === "critical" ? "#fee2e2" :
                            item.severity === "high" ? "#ffedd5" : "#fef3c7",
                          color: item.severity === "critical" ? "#991b1b" :
                            item.severity === "high" ? "#9a3412" : "#92400e",
                        }}>
                          {item.severity}
                        </span>
                        <p className="font-medium text-sm">{item.type}</p>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Target: {item.target} • {item.date}
                      </p>
                    </div>
                    <button className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200">Investigate</button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Audit Log */}
          <div className="card mb-8">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-900">📋 Recent Audit Log</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Time</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">User</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Action</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Entity</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase">IP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[
                    { time: "2 min ago", user: "Admin (jane)", action: "PROVIDER_VERIFIED", entity: "SACCO Kenya", ip: "196.1.xxx.xx" },
                    { time: "15 min ago", user: "Moderator (john)", action: "REPORT_RESOLVED", entity: "Report #142", ip: "196.1.xxx.yy" },
                    { time: "1 hour ago", user: "System", action: "TRUST_SCORE_UPDATED", entity: "Nairobi Bank", ip: "-" },
                    { time: "2 hours ago", user: "Admin (jane)", action: "REVIEW_APPROVED", entity: "Review #891", ip: "196.1.xxx.xx" },
                    { time: "3 hours ago", user: "System", action: "LICENSE_EXPIRED", entity: "Old Loans Ltd", ip: "-" },
                  ].map((log, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-6 py-3 text-gray-500">{log.time}</td>
                      <td className="px-6 py-3 font-medium">{log.user}</td>
                      <td className="px-6 py-3">
                        <code className="bg-gray-100 px-2 py-0.5 rounded text-xs">{log.action}</code>
                      </td>
                      <td className="px-6 py-3">{log.entity}</td>
                      <td className="px-6 py-3 text-gray-400">{log.ip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Security Checklist */}
          <div className="card">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-900">🛡️ Security & Compliance Status</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { check: "Role-Based Access Control", status: true },
                  { check: "Multi-Factor Authentication", status: true },
                  { check: "Encrypted Data Storage", status: true },
                  { check: "API Rate Limiting", status: true },
                  { check: "Prompt Injection Protection", status: true },
                  { check: "Audit Log System", status: true },
                  { check: "Fraud Detection Engine", status: true },
                  { check: "Content Moderation", status: true },
                  { check: "Data Privacy Compliance (ODPC)", status: true },
                  { check: "KYC Verification Flow", status: true },
                  { check: "Licence Validation Pipeline", status: true },
                  { check: "Automated Suspicious Activity Alerts", status: false },
                ].map((item) => (
                  <div key={item.check} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                    <span className={`text-lg ${item.status ? "text-green-500" : "text-yellow-500"}`}>
                      {item.status ? "✅" : "⏳"}
                    </span>
                    <span className="text-sm text-gray-700">{item.check}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
