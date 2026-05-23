import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { teacherId, sessionType, scheduledAt, notes } = await req.json();

  // Check if free trial already used
  if (sessionType === "free_trial") {
    const { data: existingTrial } = await supabase
      .from("free_trials")
      .select("id")
      .eq("student_id", user.id)
      .not("used_at", "is", null)
      .single();

    if (existingTrial) {
      return NextResponse.json({ error: "Free trial already used" }, { status: 400 });
    }
  }

  // Fetch teacher's meet link
  const { data: teacher } = await supabase
    .from("teachers")
    .select("meet_link")
    .eq("id", teacherId)
    .single();

  const { data: booking, error } = await supabase
    .from("bookings")
    .insert({
      student_id: user.id,
      teacher_id: teacherId,
      session_type: sessionType,
      scheduled_at: scheduledAt,
      notes,
      meet_link: teacher?.meet_link,
      status: "confirmed",
      price_aud: sessionType === "free_trial" ? 0 : null,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Mark free trial as used
  if (sessionType === "free_trial") {
    await supabase.from("free_trials").upsert({
      student_id: user.id,
      used_at: new Date().toISOString(),
      booking_id: booking.id,
    });
  }

  return NextResponse.json({ booking });
}

export async function GET(req: NextRequest) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const role = searchParams.get("role") ?? "student";

  const query = supabase
    .from("bookings")
    .select("*, teachers(profiles(full_name))")
    .order("scheduled_at", { ascending: true });

  if (role === "student") {
    query.eq("student_id", user.id);
  } else {
    query.eq("teacher_id", user.id);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ bookings: data });
}
