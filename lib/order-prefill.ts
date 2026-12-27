import { BACKEND_APP } from "@/lib/backend-app";

const REPORT_ID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export type OrderPrefill = {
  url: string;
  firstName: string;
  email: string;
};

export function parseReportId(raw: string | undefined): string {
  const value = raw?.trim() ?? "";
  return REPORT_ID.test(value) ? value : "";
}

/** Website, Vorname und E-Mail kommen nur serverseitig aus dem Gratis-Report. */
export async function loadOrderPrefill(reportId: string): Promise<OrderPrefill | null> {
  const id = parseReportId(reportId);
  if (!id) return null;
  try {
    const res = await fetch(
      `${BACKEND_APP}/api/public/order-prefill?reportId=${encodeURIComponent(id)}`,
      { cache: "no-store" },
    );
    if (!res.ok) return null;
    const body = (await res.json()) as Partial<OrderPrefill>;
    const url = typeof body.url === "string" ? body.url.trim() : "";
    const firstName = typeof body.firstName === "string" ? body.firstName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    if (!url && !firstName && !email) return null;
    return { url, firstName, email };
  } catch {
    return null;
  }
}
