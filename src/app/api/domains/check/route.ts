import { NextResponse } from "next/server";
import { secrets } from "@/lib/secrets";

/** Domains above this yearly USD price count as unavailable to the merchant. */
const MAX_PRICE_USD = Number(process.env.DOMAIN_MAX_PRICE_USD || "18");

type PublicResult = { domain: string; available: boolean; reason?: string };

function refuseCrossSite(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  return Boolean(site && site !== "same-origin" && site !== "none");
}

function mockCheck(slug: string, tlds: string[]): PublicResult[] {
  return tlds.map((tld) => {
    const domain = `${slug}.${tld.replace(/^\./, "")}`;
    // Simple deterministic mock: names ending in "x" look taken; .sv always "pending review"
    if (tld.replace(/^\./, "") === "sv") {
      return { domain, available: true, reason: "manual_sv" };
    }
    const taken = slug.endsWith("x") || slug.length < 3;
    return { domain, available: !taken };
  });
}

export async function POST(request: Request) {
  if (refuseCrossSite(request)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  let body: { slug?: string; tlds?: string[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const slug = (body.slug || "")
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .slice(0, 40);
  const tlds = (body.tlds || ["com", "shop"]).map((t) => t.replace(/^\./, ""));
  if (!slug || tlds.length === 0) {
    return NextResponse.json({ error: "missing_slug" }, { status: 400 });
  }

  const token = secrets.hostinger.apiToken();
  if (!token) {
    return NextResponse.json({
      mode: "mock",
      maxPriceUsd: MAX_PRICE_USD,
      results: mockCheck(slug, tlds),
    });
  }

  try {
    const res = await fetch("https://developers.hostinger.com/api/domains/v1/availability", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ domain: slug, tlds }),
    });

    if (!res.ok) {
      return NextResponse.json({
        mode: "fallback_mock",
        maxPriceUsd: MAX_PRICE_USD,
        results: mockCheck(slug, tlds),
      });
    }

    const data = (await res.json()) as unknown;
    const rows = Array.isArray(data) ? data : Array.isArray((data as { data?: unknown }).data)
      ? ((data as { data: unknown[] }).data)
      : [];

    const results: PublicResult[] = rows.map((row) => {
      const r = row as {
        domain?: string;
        is_available?: boolean;
        available?: boolean;
        is_premium?: boolean;
        price?: number;
        price_yearly?: number;
      };
      const domain = r.domain || `${slug}.com`;
      const free = Boolean(r.is_available ?? r.available);
      const price = Number(r.price_yearly ?? r.price ?? 0);
      const premium = Boolean(r.is_premium);
      const tooExpensive = premium || (price > 0 && price > MAX_PRICE_USD);
      // Merchant never sees price — only whether we can include it in the plan
      return {
        domain,
        available: free && !tooExpensive,
        reason: tooExpensive ? "over_budget" : undefined,
      };
    });

    // Ensure requested TLDs appear even if API omitted some
    for (const tld of tlds) {
      const full = `${slug}.${tld}`;
      if (!results.some((r) => r.domain === full)) {
        results.push({ domain: full, available: false });
      }
    }

    return NextResponse.json({ mode: "hostinger", maxPriceUsd: MAX_PRICE_USD, results });
  } catch {
    return NextResponse.json({
      mode: "fallback_mock",
      maxPriceUsd: MAX_PRICE_USD,
      results: mockCheck(slug, tlds),
    });
  }
}
