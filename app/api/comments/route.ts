import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  const { data, error } = await supabase
    .from("comments")
    .insert({
      video_id: body.video_id,
      parent_comment_id: body.parent_comment_id || null,
      author_id: user.id,
      type: body.type,
      text_content: body.text_content || null,
      video_url: body.video_url || null,
      timestamp_seconds: body.timestamp_seconds || null,
    })
    .select("*, author:users(id, username, avatar_url)")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
