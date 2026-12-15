import { NextResponse } from "next/server";
import { createSupabaseAnon, supabaseConfigured } from "@/lib/supabase/admin";

function refuseCrossSite(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  return Boolean(site && site !== "same-origin" && site !== "none");
}

export async function POST(request: Request) {
  if (refuseCrossSite(request)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  let body: { email?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const email = (body.email || "").trim().toLowerCase();
  const password = body.password || "";
  if (!email || !password) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  if (supabaseConfigured()) {
    const supabase = createSupabaseAnon();
    if (!supabase) {
      return NextResponse.json({ error: "supabase_unavailable" }, { status: 503 });
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.session) {
      return NextResponse.json(
        { error: "auth_failed", message: error?.message || "No se pudo entrar" },
        { status: 401 },
      );
    }
    return NextResponse.json({
      mode: "supabase",
      email: data.user.email,
      access_token: data.session.access_token,
    });
  }

  // Mock: any email/password works for local / Pages demo
  return NextResponse.json({ mode: "mock", email });
}
