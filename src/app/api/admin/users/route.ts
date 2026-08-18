import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users, providers } from "@/db/schema";
import { desc, eq, ilike, or } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q") || "";
    const role = searchParams.get("role") || "";

    let result = db.select().from(users);

    if (query) {
      // Use raw query for complex filtering
      return NextResponse.json({ users: [] });
    }

    if (role) {
      return NextResponse.json({ users: [] });
    }

    const usersList = await db
      .select()
      .from(users)
      .orderBy(desc(users.createdAt))
      .limit(50);

    // Strip sensitive data
    const safeUsers = usersList.map(({ passwordHash, mfaSecret, ...user }) => user);

    return NextResponse.json({ users: safeUsers });
  } catch (error: any) {
    console.error("Get users error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Ban/suspend a user
export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId, isActive } = body;
    const adminId = parseInt(req.headers.get("x-user-id") || "0");

    if (!userId || !adminId) {
      return NextResponse.json({ error: "User ID and admin auth required" }, { status: 400 });
    }

    await db.update(users).set({ isActive }).where(eq(users.id, userId));

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Update user error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
