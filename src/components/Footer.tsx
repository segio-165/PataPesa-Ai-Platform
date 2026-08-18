"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 hero-gradient rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">PP</span>
              </div>
              <span className="text-lg font-bold text-white">PataPesa-AI</span>
            </div>
            <p className="text-gray-400 text-sm max-w-md leading-relaxed">
              Kenya&apos;s trusted platform for finding, comparing, and verifying
              financial service providers. We prioritise verified and regulated
              professionals to reduce scams and build trust in Kenya&apos;s
              financial sector.
            </p>
            <div className="mt-4 flex gap-3 flex-wrap">
              <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-green-900 text-green-300">✓ Verified Providers</span>
              <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-900 text-blue-300">🔒 Secure Platform</span>
              <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-purple-900 text-purple-300">🤖 AI-Powered</span>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Platform</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/dashboard/user" className="hover:text-white transition-colors">Find Providers</Link></li>
              <li><Link href="/chat" className="hover:text-white transition-colors">MONEYai Chatbot</Link></li>
              <li><Link href="/register" className="hover:text-white transition-colors">Become a Provider</Link></li>
              <li><Link href="/dashboard/admin" className="hover:text-white transition-colors">Admin Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Trust & Safety</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Verification Process</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Scam Reporting</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dispute Resolution</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Data Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © 2025 PataPesa-AI. Built for Kenya&apos;s financial sector. Compliant with Kenyan data protection laws.
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>Regulated by:</span>
            <span className="text-gray-400">CBK • SASRA • CMA • IRA • AAOB</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
