import { isAdmin, json, preflight } from "@/lib/adminAuth";
import { deleteTracking, normalizePhone, parseOrderId, saveTracking } from "@/lib/orderTracking";

// Save (PUT) or remove (DELETE) one order's tracking code. Admin login required.

type Ctx = { params: Promise<{ orderId: string }> };

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) || null : null);

function isWebUrl(v: string): boolean {
  try {
    return ["http:", "https:"].includes(new URL(v).protocol);
  } catch {
    return false;
  }
}

export async function OPTIONS(request: Request) {
  return preflight(request, "PUT, DELETE");
}

async function change(request: Request, ctx: Ctx, action: (orderId: number) => Promise<string | void>) {
  if (!(await isAdmin(request))) return json(request, { success: false, error: "Unauthorized" }, 401);
  const orderId = parseOrderId((await ctx.params).orderId);
  if (!orderId) return json(request, { success: false, error: "Invalid order" }, 400);
  try {
    const problem = await action(orderId);
    return problem ? json(request, { success: false, error: problem }, 400) : json(request, { success: true });
  } catch (error) {
    console.error(`Tracking ${request.method} failed:`, error);
    return json(request, { success: false, error: "Could not save tracking. Please try again." }, 500);
  }
}

export async function PUT(request: Request, ctx: Ctx) {
  return change(request, ctx, async (orderId) => {
    const body = await request.json().catch(() => null);
    const trackingNumber = str(body?.trackingNumber, 60);
    const trackingUrl = str(body?.trackingUrl, 500);
    if (!trackingNumber) return "Enter the tracking code";
    if (trackingUrl && !isWebUrl(trackingUrl)) return "The tracking link must start with https://";
    const phones: unknown[] = Array.isArray(body.phones) ? body.phones.slice(0, 5) : [];
    await saveTracking({
      orderId,
      courier: str(body.courier, 60),
      trackingNumber,
      trackingUrl,
      phones: [...new Set(phones.map(normalizePhone).filter((p): p is string => !!p))],
    });
  });
}

export async function DELETE(request: Request, ctx: Ctx) {
  return change(request, ctx, deleteTracking);
}
