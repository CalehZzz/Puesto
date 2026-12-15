import { NextResponse } from "next/server";
import { integrationStatus } from "@/lib/secrets";

export async function GET(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const status = integrationStatus();
  const summary = Object.fromEntries(
    Object.entries(status).map(([id, value]) => [
      id,
      { configured: value.configured, missing: value.missing },
    ]),
  );

  return NextResponse.json({
    mode: Object.values(status).every((s) => s.configured) ? "live" : "mock",
    integrations: summary,
  });
}
