import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { chatSessions, chatMessages } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const userId = parseInt(req.headers.get("x-user-id") || "0");

    if (!userId) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const sessions = await db
      .select()
      .from(chatSessions)
      .where(eq(chatSessions.userId, userId))
      .orderBy(desc(chatSessions.updatedAt))
      .limit(20);

    return NextResponse.json({ sessions });
  } catch (error: any) {
    console.error("Get chat sessions error:", error);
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

    const { title } = body;

    const [session] = await db
      .insert(chatSessions)
      .values({ userId, title: title || "New Chat" })
      .returning();

    return NextResponse.json({ session }, { status: 201 });
  } catch (error: any) {
    console.error("Create chat session error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
