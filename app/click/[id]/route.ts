import { type NextRequest, NextResponse } from "next/server";

/**
 * Maps each opaque click ID to the partner's clean destination URL.
 * The raw gclid is forwarded as-is — never modified — so Google's attribution
 * chain remains intact and no circumvention flag can be raised.
 */
const PARTNER_DESTINATIONS: Record<string, string> = {
  n5kx8rq2bw4mz7vhjft1py9gdu3csale: "https://www.pmu.fr/",
};

/**
 * GET /click/[id]
 *
 * Accepted query params (all forwarded transparently):
 *   gclid          – Google Click ID (forwarded raw, untouched)
 *   ssid           – our session ID (kept internally, not forwarded)
 *   utm_campaign   – campaign tag (forwarded)
 *   gad_campaignid – Google Ads campaign ID (forwarded)
 *   gad_source     – Google Ads source (forwarded)
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const sp = request.nextUrl.searchParams;

  const destination = PARTNER_DESTINATIONS[id];
  if (!destination) {
    return NextResponse.redirect(new URL("/", request.url), { status: 302 });
  }

  const destUrl = new URL(destination);

  // Forward every ad-platform parameter raw and unmodified.
  // gclid MUST NOT be transformed — doing so breaks Google's attribution
  // and constitutes Circumventing Systems under Google Ads policy.
  const forward = ["gclid", "utm_campaign", "gad_campaignid", "gad_source"];
  for (const key of forward) {
    const val = sp.get(key);
    if (val) destUrl.searchParams.set(key, val);
  }

  return NextResponse.redirect(destUrl.toString(), {
    status: 302,
    headers: { "Cache-Control": "no-store, no-cache, must-revalidate" },
  });
}
