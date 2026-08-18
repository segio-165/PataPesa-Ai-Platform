"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ProviderDetail() {
  const params = useParams();
  const providerId = params?.id as string;

  const [reviews, setReviews] = useState([
    {
      id: 1,
      rating: 5,
      title: "Excellent service",
      comment: "Very professional team. Their audit was thorough and completed on time.",
      isVerified: true,
      date: "2025-01-15",
    },
    {
      id: 2,
      rating: 4,
      title: "Good experience",
      comment: "Responsive and knowledgeable. Would recommend for SACCO members.",
      isVerified: true,
      date: "2025-01-10",
    },
  ]);

  const [reviewForm, setReviewForm] = useState({ rating: 5, title: "", comment: "" });
  const [reportForm, setReportForm] = useState({ reportType: "", description: "" });
  const [activeTab, setActiveTab] = useState("overview");

  // Mock provider data
  const provider = {
    id: providerId,
    businessName: "Nairobi Financial Services Ltd",
    category: "financial_consultant",
    subCategory: "Wealth Management",
    description: "Leading financial consulting firm in Kenya with over 15 years of experience in wealth management, investment advisory, and financial planning services.",
    location: "Westlands, Nairobi",
    county: "Nairobi",
    services: ["Wealth Management", "Investment Advisory", "Financial Planning", "Retirement Planning", "Tax Advisory"],
    licenseNumber: "CBK/LIC/2024/0456",
    licenseAuthority: "Central Bank of Kenya (CBK)",
    licenseExpiry: "2026-12-31",
    rating: 4.6,
    reviewCount: 47,
    trustScore: 88,
    verificationStatus: "verified",
    website: "https://example.com",
    phone: "+254 700 123 456",
    email: "info@example.com",
    isFeatured: true,
    pricing: { consultation: "KES 5,000/hr", audit: "KES 25,000+", advisory: "Custom" },
  };

  const verificationBadge =
    provider.verificationStatus === "verified"
      ? "badge-verified"
      : "badge-pending";

  const stars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? "text-yellow-400" : "text-gray-300"}>★</span>
    ));
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-gray-700">Home</Link>
            <span className="text-gray-300">/</span>
            <Link href="/dashboard/user" className="text-gray-500 hover:text-gray-700">Providers</Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium">{provider.businessName}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div className="card card-body">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl font-bold text-gray-900">{provider.businessName}</h1>
                    <span className={`badge ${verificationBadge}`}>
                      {provider.verificationStatus === "verified" ? "✓ Verified" : provider.verificationStatus}
                    </span>
                    {provider.isFeatured && <span className="text-yellow-500">⭐ Featured</span>}
                  </div>
                  <p className="text-sm text-gray-500 capitalize">
                    {provider.category.replace("_", " ")}
                    {provider.subCategory ? ` • ${provider.subCategory}` : ""}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href="/chat" className="btn-outline text-sm">
                    💬 Ask MONEYai
                  </Link>
                  <button
                    onClick={() => setActiveTab("report")}
                    className="btn-danger text-sm"
                  >
                    🚨 Report
                  </button>
                </div>
              </div>

              <p className="text-gray-600 mb-4">{provider.description}</p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: "Location", value: provider.location },
                  { label: "County", value: provider.county },
                  { label: "Rating", value: `⭐ ${provider.rating} (${provider.reviewCount})` },
                  { label: "Trust Score", value: `${provider.trustScore}/100` },
                  { label: "Phone", value: provider.phone },
                  { label: "Email", value: provider.email },
                ].map((item) => (
                  <div key={item.label} className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500">{item.label}</p>
                    <p className="text-sm font-medium">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <h3 className="font-semibold mb-2">Services</h3>
                <div className="flex flex-wrap gap-2">
                  {provider.services.map((s) => (
                    <span key={s} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {provider.pricing && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <h3 className="font-semibold mb-2">💰 Pricing</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {Object.entries(provider.pricing).map(([key, value]) => (
                      <div key={key} className="bg-green-50 p-3 rounded-lg">
                        <p className="text-xs text-gray-500 capitalize">{key}</p>
                        <p className="text-sm font-medium text-green-700">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Tabs */}
            <div className="card">
              <div className="border-b border-gray-200">
                <div className="flex">
                  {["overview", "reviews", "report"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors capitalize ${
                        activeTab === tab
                          ? "border-blue-600 text-blue-600"
                          : "border-transparent text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      {tab === "overview" && "📋 "}
                      {tab === "reviews" && "⭐ "}
                      {tab === "report" && "🚨 "}
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6">
                {activeTab === "overview" && (
                  <div className="space-y-4">
                    <h3 className="font-bold">About This Provider</h3>
                    <p className="text-gray-600">{provider.description}</p>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-900 mb-2">🔐 Verification Details</h4>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="text-blue-700">Licence:</span>{" "}
                          <span className="text-blue-900 font-medium">{provider.licenseNumber}</span>
                        </div>
                        <div>
                          <span className="text-blue-700">Authority:</span>{" "}
                          <span className="text-blue-900 font-medium">{provider.licenseAuthority}</span>
                        </div>
                        <div>
                          <span className="text-blue-700">Expiry:</span>{" "}
                          <span className="text-blue-900 font-medium">{provider.licenseExpiry}</span>
                        </div>
                        <div>
                          <span className="text-blue-700">Status:</span>{" "}
                          <span className="badge badge-verified">Verified</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                      <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Safety Reminder</h4>
                      <ul className="text-sm text-yellow-700 space-y-1">
                        <li>• Always verify the provider's identity before any financial transaction</li>
                        <li>• Confirm licence details independently with the issuing authority</li>
                        <li>• Never share your banking details or PIN with anyone</li>
                        <li>• Report suspicious behaviour immediately</li>
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === "reviews" && (
                  <div className="space-y-6">
                    {/* Rating Summary */}
                    <div className="flex items-center gap-6 bg-gray-50 p-4 rounded-lg">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-gray-900">{provider.rating}</div>
                        <div className="text-lg text-yellow-400 mt-1">
                          {stars(Math.round(provider.rating))}
                        </div>
                        <div className="text-sm text-gray-500 mt-1">{provider.reviewCount} reviews</div>
                      </div>
                      <div className="flex-1 space-y-1">
                        {[5, 4, 3, 2, 1].map((star) => (
                          <div key={star} className="flex items-center gap-2">
                            <span className="text-sm text-gray-500 w-4">{star}</span>
                            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-yellow-400 rounded-full"
                                style={{
                                  width: `${star === 5 ? "60" : star === 4 ? "25" : star === 3 ? "10" : star === 2 ? "3" : "2"}%`,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Write Review */}
                    <div className="border-t border-gray-200 pt-6">
                      <h3 className="font-bold mb-4">Write a Review</h3>
                      <form className="space-y-4">
                        <div>
                          <label className="label-field">Rating</label>
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((n) => (
                              <button
                                key={n}
                                type="button"
                                onClick={() => setReviewForm({ ...reviewForm, rating: n })}
                                className={`text-2xl ${n <= reviewForm.rating ? "text-yellow-400" : "text-gray-300"}`}
                              >
                                ★
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="label-field">Title</label>
                          <input
                            type="text"
                            value={reviewForm.title}
                            onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                            className="input-field"
                            placeholder="Summary of your experience"
                          />
                        </div>
                        <div>
                          <label className="label-field">Review</label>
                          <textarea
                            value={reviewForm.comment}
                            onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                            className="input-field"
                            rows={4}
                            placeholder="Describe your experience with this provider..."
                          />
                        </div>
                        <button type="submit" className="btn-primary">
                          Submit Review
                        </button>
                        <p className="text-xs text-gray-500">
                          Reviews are moderated before publishing to prevent fake or abusive content.
                        </p>
                      </form>
                    </div>

                    {/* Existing Reviews */}
                    <div className="border-t border-gray-200 pt-6">
                      <h3 className="font-bold mb-4">Customer Reviews</h3>
                      <div className="space-y-4">
                        {reviews.map((review) => (
                          <div key={review.id} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 text-sm font-medium">
                                  U
                                </div>
                                <div>
                                  <p className="text-sm font-medium">Verified User</p>
                                  <p className="text-xs text-gray-500">{review.date}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                {review.isVerified && (
                                  <span className="badge badge-verified text-[10px]">✓ Verified</span>
                                )}
                                <div className="text-yellow-400 text-sm">{stars(review.rating)}</div>
                              </div>
                            </div>
                            <h4 className="font-medium text-sm">{review.title}</h4>
                            <p className="text-sm text-gray-600 mt-1">{review.comment}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "report" && (
                  <div className="space-y-6">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <h3 className="font-bold text-red-800 mb-2">🚨 Report Suspicious Activity</h3>
                      <p className="text-sm text-red-700">
                        Use this form to report scams, fraud, impersonation, or any suspicious behaviour.
                        Reports are reviewed by our moderation team within 48 hours.
                      </p>
                    </div>

                    <form className="space-y-4">
                      <div>
                        <label className="label-field">Report Type</label>
                        <select
                          value={reportForm.reportType}
                          onChange={(e) => setReportForm({ ...reportForm, reportType: e.target.value })}
                          className="input-field"
                        >
                          <option value="">Select report type</option>
                          <option value="scam">Scam / Fraud</option>
                          <option value="impersonation">Impersonation</option>
                          <option value="fake_reviews">Fake Reviews</option>
                          <option value="unlicensed">Unlicensed Operation</option>
                          <option value="unsafe_practices">Unsafe Practices</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="label-field">Description *</label>
                        <textarea
                          value={reportForm.description}
                          onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                          className="input-field"
                          rows={6}
                          placeholder="Describe the suspicious activity in detail. Include dates, amounts, and any evidence..."
                          required
                        />
                      </div>
                      <div>
                        <label className="label-field">Evidence</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-red-400 transition-colors cursor-pointer">
                          <div className="text-2xl mb-2">📎</div>
                          <p className="text-sm text-gray-500">Upload screenshots, documents, or messages</p>
                          <p className="text-xs text-gray-400 mt-1">PDF, JPG, PNG (max 10MB each)</p>
                        </div>
                      </div>
                      <button type="submit" className="btn-danger w-full py-3">
                        Submit Report
                      </button>
                      <p className="text-xs text-gray-500 text-center">
                        Your report is confidential. You will receive updates on the investigation status.
                        False reports may result in account suspension.
                      </p>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trust Score Card */}
            <div className="card card-body">
              <h3 className="font-bold mb-4">📊 Trust Score Breakdown</h3>
              <div className="space-y-3">
                {[
                  { label: "Verified Identity", score: 30, max: 30, color: "bg-green-500" },
                  { label: "Valid Licence", score: 20, max: 20, color: "bg-blue-500" },
                  { label: "Positive Reviews", score: 18, max: 20, color: "bg-yellow-500" },
                  { label: "Response Time", score: 8, max: 10, color: "bg-purple-500" },
                  { label: "No Open Reports", score: 10, max: 10, color: "bg-teal-500" },
                  { label: "KRAP Registered", score: 2, max: 10, color: "bg-orange-500" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">{item.label}</span>
                      <span className="font-medium">{item.score}/{item.max}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full`}
                        style={{ width: `${(item.score / item.max) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg text-center">
                <p className="text-2xl font-bold text-blue-800">{provider.trustScore}/100</p>
                <p className="text-xs text-blue-600">Overall Trust Score</p>
              </div>
            </div>

            {/* Similar Providers */}
            <div className="card card-body">
              <h3 className="font-bold mb-4">Similar Providers</h3>
              <div className="space-y-3">
                {[
                  { name: "Kenya Wealth Advisory", county: "Nairobi", rating: 4.3, verified: true },
                  { name: "Coast Financial Hub", county: "Mombasa", rating: 4.5, verified: true },
                  { name: "Uganda-Kenya Finance", county: "Nakuru", rating: 3.9, verified: false },
                ].map((p) => (
                  <Link key={p.name} href="/dashboard/user" className="block p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">{p.name}</p>
                        <p className="text-xs text-gray-500">{p.county}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm">⭐ {p.rating}</p>
                        {p.verified && <span className="badge badge-verified text-[10px]">✓ Verified</span>}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Dispute Resolution */}
            <div className="card card-body bg-purple-50 border-purple-200">
              <h3 className="font-bold mb-2">⚖️ Dispute Resolution</h3>
              <p className="text-sm text-purple-800 mb-3">
                Having an issue with this provider? File a formal dispute for resolution.
              </p>
              <Link href="/dashboard/user" className="btn-primary text-sm w-full text-center">
                File a Dispute
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
