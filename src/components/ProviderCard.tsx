"use client";

import Link from "next/link";

interface ProviderCardProps {
  provider: any;
}

export default function ProviderCard({ provider }: ProviderCardProps) {
  const verificationBadge =
    provider.verificationStatus === "verified"
      ? "bg-green-100 text-green-800"
      : provider.verificationStatus === "pending"
      ? "bg-yellow-100 text-yellow-800"
      : provider.verificationStatus === "rejected"
      ? "bg-red-100 text-red-800"
      : "bg-gray-100 text-gray-800";

  return (
    <Link href={`/providers/${provider.id}`} className="block">
      <div className="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-200 h-full flex flex-col">
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-gray-900 truncate">{provider.businessName}</h3>
                {provider.isFeatured && (
                  <span className="text-yellow-500 text-xs" title="Featured">⭐</span>
                )}
              </div>
              <p className="text-xs text-gray-500 capitalize">
                {provider.category.replace("_", " ")}
                {provider.subCategory ? ` • ${provider.subCategory}` : ""}
              </p>
            </div>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${verificationBadge} flex-shrink-0 ml-2`}>
              {provider.verificationStatus === "verified" ? "✓ Verified" : provider.verificationStatus}
            </span>
          </div>

          {provider.description && (
            <p className="text-sm text-gray-600 mb-3 line-clamp-2 flex-1">{provider.description}</p>
          )}

          <div className="space-y-2 mt-auto">
            {provider.services?.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {provider.services.slice(0, 3).map((s: string, i: number) => (
                  <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded">
                    {s}
                  </span>
                ))}
                {provider.services.length > 3 && (
                  <span className="text-xs text-gray-400">+{provider.services.length - 3} more</span>
                )}
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <div className="flex items-center gap-3 text-sm">
                <span className="flex items-center gap-1 text-gray-600">
                  📍 {provider.county}
                </span>
                <span className="flex items-center gap-1">
                  ⭐ <span className="font-medium">{provider.rating || "N/A"}</span>
                  <span className="text-gray-400">({provider.reviewCount || 0})</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      provider.trustScore >= 70
                        ? "bg-green-500"
                        : provider.trustScore >= 40
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${provider.trustScore}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-gray-600">{provider.trustScore}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
