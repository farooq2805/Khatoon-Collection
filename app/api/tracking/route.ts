import { isAdmin, json, preflight } from "@/lib/adminAuth";
import { listTracking } from "@/lib/orderTracking";

// Tracking codes of every order, for the admin dashboard.

export async function OPTIONS(request: Request) {
  return preflight(request, "GET");
}

export async function GET(request: Request) {
  if (!(await isAdmin(request))) return json(request, { success: false, error: "Unauthorized" }, 401);
  try {
    return json(request, { success: true, data: await listTracking() });
  } catch (error) {
    console.error("Tracking list failed:", error);
    return json(request, { success: false, error: "Could not load tracking" }, 500);
  }
}
