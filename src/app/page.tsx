import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Kenya's #1 Verified Financial Services Platform
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Find Trusted
              <br />
              <span className="text-green-300">Financial Experts</span>
              <br />
              in Kenya
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl leading-relaxed">
              PataPesa-AI helps you find, compare, and verify SACCOs, banks,
              auditors, loan providers, and financial professionals across
              Kenya — with AI-powered assistance from MONEYai.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/dashboard/user" className="bg-white text-blue-800 font-bold py-3 px-8 rounded-xl hover:bg-blue-50 transition-colors shadow-lg text-lg">
                Search Providers
              </Link>
              <Link href="/chat" className="bg-white/10 backdrop-blur-sm border border-white/30 text-white font-bold py-3 px-8 rounded-xl hover:bg-white/20 transition-colors text-lg">
                💬 Talk to MONEYai
              </Link>
              <Link href="/register" className="bg-green-500 text-white font-bold py-3 px-8 rounded-xl hover:bg-green-600 transition-colors shadow-lg text-lg">
                Become a Provider
              </Link>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl">
            {[
              { num: "500+", label: "Providers Listed" },
              { num: "47", label: "Counties Covered" },
              { num: "95%", label: "Verified Rate" },
              { num: "24/7", label: "AI Assistance" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-green-300">{stat.num}</div>
                <div className="text-sm text-blue-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Financial Services We Cover</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              From SACCOs to tax consultants — find verified professionals across Kenya's entire financial ecosystem
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { icon: "🏦", name: "Banks", color: "bg-blue-50 border-blue-200" },
              { icon: "🤝", name: "SACCOs", color: "bg-green-50 border-green-200" },
              { icon: "📊", name: "Auditors", color: "bg-purple-50 border-purple-200" },
              { icon: "💰", name: "Loan Providers", color: "bg-yellow-50 border-yellow-200" },
              { icon: "⚖️", name: "Auctioneers", color: "bg-red-50 border-red-200" },
              { icon: "💼", name: "Consultants", color: "bg-indigo-50 border-indigo-200" },
              { icon: "🛡️", name: "Insurance", color: "bg-teal-50 border-teal-200" },
              { icon: "📈", name: "Investment", color: "bg-orange-50 border-orange-200" },
              { icon: "🧾", name: "Tax Experts", color: "bg-pink-50 border-pink-200" },
              { icon: "🔍", name: "More Services", color: "bg-gray-50 border-gray-200" },
            ].map((cat) => (
              <Link key={cat.name} href="/dashboard/user" className={`text-center p-5 rounded-xl border ${cat.color} hover:shadow-md transition-shadow`}>
                <div className="text-3xl mb-2">{cat.icon}</div>
                <div className="font-semibold text-gray-800">{cat.name}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">How PataPesa-AI Works</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              A secure, verified, and AI-powered platform designed to protect you
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Search & Discover",
                desc: "Search verified providers by category, location, rating, and trust score.",
                icon: "🔍",
              },
              {
                step: "02",
                title: "Compare & Review",
                desc: "Compare providers side by side, read authentic reviews, and check verification status.",
                icon: "📋",
              },
              {
                step: "03",
                title: "Verify & Connect",
                desc: "Only engage with verified providers. Check licence details and trust scores.",
                icon: "✅",
              },
              {
                step: "04",
                title: "Ask MONEYai",
                desc: "Get AI-powered answers about providers, services, and financial guidance safely.",
                icon: "🤖",
              },
            ].map((item) => (
              <div key={item.step} className="text-center card card-body relative">
                <div className="absolute -top-3 -left-3 w-8 h-8 hero-gradient rounded-lg flex items-center justify-center text-white text-xs font-bold">
                  {item.step}
                </div>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Safety */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Built for Trust & Safety
              </h2>
              <div className="space-y-4">
                {[
                  {
                    title: "Multi-Step Verification",
                    desc: "Identity, licence, and document verification by our moderation team.",
                    icon: "🔐",
                  },
                  {
                    title: "Scam Reporting System",
                    desc: "Report suspicious activity. Our team investigates within 48 hours.",
                    icon: "🚨",
                  },
                  {
                    title: "Trust Scores",
                    desc: "Algorithmic trust scores based on verification, reviews, and compliance.",
                    icon: "📊",
                  },
                  {
                    title: "Regulatory Alignment",
                    desc: "Aligned with CBK, SASRA, CMA, and Kenyan data protection laws.",
                    icon: "⚖️",
                  },
                  {
                    title: "AI Safety Controls",
                    desc: "MONEYai uses RAG with verified data only — never guesses or fabricates.",
                    icon: "🛡️",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 items-start p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="text-2xl flex-shrink-0">{item.icon}</div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-900 to-green-700 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">🤖 Meet MONEYai</h3>
              <p className="text-blue-100 mb-6 leading-relaxed">
                Your AI financial assistant trained on verified Kenyan financial data.
                MONEYai answers questions about providers, services, and regulations —
                always from verified sources, never guessing.
              </p>
              <div className="space-y-3 mb-6">
                {[
                  "✅ Answers only from verified data",
                  "✅ No fabricated provider details",
                  "✅ Safe refusal for uncertain queries",
                  "✅ Prompt injection protection",
                  "✅ Data privacy compliant",
                ].map((item) => (
                  <div key={item} className="text-sm">{item}</div>
                ))}
              </div>
              <Link href="/chat" className="inline-block bg-white text-blue-800 font-bold py-3 px-6 rounded-xl hover:bg-blue-50 transition-colors">
                Try MONEYai Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 hero-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Trusted Financial Services?</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Join thousands of Kenyans using PataPesa-AI to find verified financial professionals
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/register" className="bg-white text-blue-800 font-bold py-3 px-8 rounded-xl hover:bg-blue-50 transition-colors text-lg">
              Create Free Account
            </Link>
            <Link href="/dashboard/user" className="bg-white/10 backdrop-blur-sm border border-white/30 text-white font-bold py-3 px-8 rounded-xl hover:bg-white/20 transition-colors text-lg">
              Browse Providers
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
