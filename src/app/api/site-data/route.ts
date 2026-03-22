import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { DEFAULT_PROFILE_IMAGE } from "@/lib/default-profile-image";

export const dynamic = "force-dynamic";

function getClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

export async function GET() {
  const sb = getClient();
  if (!sb) {
    return NextResponse.json({
      portfolio: [],
      gallery: [],
      overrides: [],
      profileImage: DEFAULT_PROFILE_IMAGE,
    });
  }

  const [portfolioRes, galleryRes, overridesRes, settingsRes] = await Promise.all([
    sb.from("portfolio_items").select("*").order("sort_order", { ascending: true }),
    sb.from("gallery_items").select("*").order("sort_order", { ascending: true }),
    sb.from("text_overrides").select("*"),
    sb.from("site_settings").select("*").eq("key", "profile_image").maybeSingle(),
  ]);

  return NextResponse.json({
    portfolio: portfolioRes.data ?? [],
    gallery: galleryRes.data ?? [],
    overrides: overridesRes.data ?? [],
    profileImage: settingsRes.data?.value ?? DEFAULT_PROFILE_IMAGE,
  });
}
