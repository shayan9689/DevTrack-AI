import { NextResponse } from "next/server";

/**
 * GET /api/env-check — Only in development.
 * Returns whether Supabase env vars are set (no secret values).
 * Remove or guard in production.
 */
export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ ok: false, reason: "disabled in production" }, { status: 404 });
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const hasUrl = !!url && url.length > 10;
  const hasKey = !!key && key.length > 10;
  return NextResponse.json({
    ok: hasUrl && hasKey,
    hasUrl,
    hasKey,
    urlPrefix: hasUrl ? url.slice(0, 30) + "…" : null,
    keyType: hasKey ? (key.startsWith("sb_publishable_") ? "publishable" : "anon") : null,
  });
}
