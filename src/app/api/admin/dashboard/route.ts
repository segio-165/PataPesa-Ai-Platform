import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { sql } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const rows = await db.execute(sql.raw(`
      SELECT
        (SELECT count(*)::int FROM users) as totalUsers,
        (SELECT count(*)::int FROM providers) as totalProviders,
        (SELECT count(*)::int FROM providers WHERE verification_status = 'verified') as verifiedProviders,
        (SELECT count(*)::int FROM reviews WHERE moderated_status = 'approved') as totalReviews,
        (SELECT count(*)::int FROM scam_reports WHERE status = 'open') as openReports,
        (SELECT count(*)::int FROM disputes WHERE status IN ('open', 'under_review')) as activeDisputes,
        (SELECT count(*)::int FROM verifications WHERE status = 'pending') as pendingVerifications
    `));

    return NextResponse.json({ stats: rows.rows?.[0] });
  } catch (error: any) {
    console.error("Dashboard stats error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
