import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

function isAuthorized(request: NextRequest): boolean {
  const secret = request.nextUrl.searchParams.get("secret");
  const authHeader = request.headers.get("authorization");

  if (
    process.env.REVALIDATION_SECRET &&
    secret === process.env.REVALIDATION_SECRET
  ) {
    return true;
  }

  // Vercel Cron sends Authorization: Bearer <CRON_SECRET>
  if (
    process.env.CRON_SECRET &&
    authHeader === `Bearer ${process.env.CRON_SECRET}`
  ) {
    return true;
  }

  return false;
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const tag = request.nextUrl.searchParams.get("tag") || "github";
  revalidateTag(tag);

  return NextResponse.json({
    revalidated: true,
    tag,
    now: Date.now(),
  });
}

export async function POST(request: NextRequest) {
  return GET(request);
}
