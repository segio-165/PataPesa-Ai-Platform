import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { reviews, providers } from "@/db/schema";
import { eq, desc, and } from "drizzle-orm";
import { logAudit } from "@/lib/audit";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const providerId = searchParams.get("providerId");

    if (!providerId) {
      return NextResponse.json({ error: "Provider ID required" }, { status: 400 });
    }

    const rows = await db
      .select()
      .from(reviews)
      .where(
        and(
          eq(reviews.providerId, parseInt(providerId)),
          eq(reviews.moderatedStatus, "approved"),
        ),
      )
      .orderBy(desc(reviews.createdAt))
      .limit(50);

    return NextResponse.json({ reviews: rows });
  } catch (error: any) {
    console.error("Get reviews error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const userId = parseInt(req.headers.get("x-user-id") || "0");

    if (!userId) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const { providerId, rating, title, comment } = body;

    if (!providerId || !rating) {
      return NextResponse.json(
        { error: "Provider ID and rating required" },
        { status: 400 },
      );
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: "Rating must be between 1 and 5" },
        { status: 400 },
      );
    }

    const providerCheck = await db
      .select()
      .from(providers)
      .where(eq(providers.id, providerId))
      .limit(1);

    if (!providerCheck.length) {
      return NextResponse.json({ error: "Provider not found" }, { status: 404 });
    }

    const existing = await db
      .select()
      .from(reviews)
      .where(and(eq(reviews.providerId, providerId), eq(reviews.userId, userId)))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json(
        { error: "You have already reviewed this provider" },
        { status: 409 },
      );
    }

    const hasAbusiveContent = /scam|fraud|fake|illegal/i.test(comment || "");
    if (hasAbusiveContent) {
      return NextResponse.json(
        {
          error:
            "Your review contains potentially problematic content. Please rephrase or submit a formal report instead.",
        },
        { status: 400 },
      );
    }

    const [review] = await db
      .insert(reviews)
      .values({
        providerId,
        userId,
        rating,
        title: title || null,
        comment: comment || null,
        moderatedStatus: "pending",
      })
      .returning();

    await logAudit(userId, "REVIEW_CREATED", "review", String(review.id), {
      providerId,
      rating,
    });

    return NextResponse.json(
      {
        review,
        message:
          "Review submitted for moderation. It will be visible after review.",
      },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("Create review error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
