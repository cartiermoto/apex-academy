import { NextResponse } from "next/server";
import { getAnswerHistory } from "@/lib/db";
import { supabaseServer } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/**
 * The signed-in user's answer history, for the daily review. Times stay in
 * ISO (UTC): the browser turns them into its own local days.
 */
export async function GET() {
  const sb = await supabaseServer();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  try {
    return NextResponse.json({ items: await getAnswerHistory({ sb, userId: user.id }) });
  } catch (err) {
    console.error("memory GET failed", err);
    return NextResponse.json({ error: "unavailable" }, { status: 500 });
  }
}
