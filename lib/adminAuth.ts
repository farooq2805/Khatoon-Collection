import { NextResponse } from "next/server";

// Shared by the storefront API routes the admin dashboard calls.

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "https://api.khatooncollection.in/api").replace(/\/+$/, "");
const ADMIN_ORIGINS = ["https://panel.khatooncollection.in", "https://dashboard.khatooncollection.in"];

export function withCors(res: NextResponse, request: Request): NextResponse {
  const origin = request.headers.get("origin") || "";
  if (ADMIN_ORIGINS.includes(origin)) {
    res.headers.set("Access-Control-Allow-Origin", origin);
    res.headers.set("Vary", "Origin");
  }
  return res;
}

export function json(request: Request, body: unknown, status = 200) {
  return withCors(NextResponse.json(body, { status }), request);
}

export function preflight(request: Request, methods: string) {
  const res = withCors(new NextResponse(null, { status: 204 }), request);
  res.headers.set("Access-Control-Allow-Methods", `${methods}, OPTIONS`);
  res.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  return res;
}

/** The bearer token must belong to an admin of the store API. */
export async function isAdmin(request: Request): Promise<boolean> {
  const auth = request.headers.get("authorization");
  if (!auth?.startsWith("Bearer ")) return false;
  try {
    const res = await fetch(`${API_URL}/auth/profile`, {
      headers: { Authorization: auth },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return false;
    const profile = await res.json();
    return /admin/i.test(String(profile?.data?.role || ""));
  } catch {
    return false;
  }
}
