import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { providers } from "@/db/schema";
import { desc, asc, ilike, or, sql } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q") || "";
    const category = searchParams.get("category") || "";
    const county = searchParams.get("county") || "";
    const verified = searchParams.get("verified") || "";
    const minRating = searchParams.get("minRating") || "";
    const sortBy = searchParams.get("sortBy") || "trustScore";
    const order = searchParams.get("order") || "desc";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    // Build WHERE clause dynamically
    const conditions: string[] = ["providers.is_active = true"];
    const params: any[] = [];
    let paramIdx = 1;

    if (query) {
      conditions.push(
        `(providers.business_name ILIKE $${paramIdx} OR providers.description ILIKE $${paramIdx} OR providers.location ILIKE $${paramIdx})`,
      );
      params.push(`%${query}%`);
      paramIdx++;
    }

    if (category) {
      conditions.push(`providers.category = $${paramIdx}`);
      params.push(category);
      paramIdx++;
    }

    if (county) {
      conditions.push(`providers.county ILIKE $${paramIdx}`);
      params.push(`%${county}%`);
      paramIdx++;
    }

    if (verified === "true") {
      conditions.push(`providers.verification_status = $${paramIdx}`);
      params.push("verified");
      paramIdx++;
    }

    if (minRating) {
      conditions.push(`providers.rating >= $${paramIdx}`);
      params.push(parseFloat(minRating));
      paramIdx++;
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const orderColumn =
      sortBy === "rating" ? "providers.rating" :
      sortBy === "createdAt" ? "providers.created_at" :
      sortBy === "name" ? "providers.business_name" :
      "providers.trust_score";
    const orderDir = order === "desc" ? "DESC" : "ASC";

    const offset = (page - 1) * limit;

    // Get providers
    const selectSql = sql.raw(
      `SELECT * FROM providers ${whereClause} ORDER BY ${orderColumn} ${orderDir} LIMIT ${limit} OFFSET ${offset}`,
    );
    const rows = await db.execute(selectSql);

    // Total count
    const countSql = sql.raw(
      `SELECT count(*)::int as count FROM providers ${whereClause}`,
    );
    const totalResult = await db.execute(countSql);
    const total = (totalResult.rows?.[0] as any)?.count || 0;

    return NextResponse.json({
      providers: rows.rows || [],
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    console.error("Search providers error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
