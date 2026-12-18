import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase.rpc("ping");

    if (error || data !== true) {
      return NextResponse.json(
        { status: "ok", db: "down" },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { status: "ok", db: "ok" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { status: "ok", db: "down" },
      { status: 503 }
    );
  }
}

