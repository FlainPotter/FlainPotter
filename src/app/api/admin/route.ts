import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";

const ADMIN_PIN = process.env.ADMIN_PIN ?? "123456";

type AdminAction =
  | "upsert-portfolio"
  | "delete-portfolio"
  | "upsert-gallery"
  | "delete-gallery"
  | "save-text-overrides"
  | "save-setting"
  | "upload-image"
  | "fetch-all";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { pin, action, payload } = body as {
    pin: string;
    action: AdminAction;
    payload: Record<string, unknown>;
  };

  if (pin !== ADMIN_PIN) {
    return NextResponse.json({ error: "Invalid PIN" }, { status: 401 });
  }

  const sb = createServiceClient();

  try {
    switch (action) {
      case "fetch-all": {
        const [portfolio, gallery, overrides, settings] = await Promise.all([
          sb.from("portfolio_items").select("*").order("sort_order"),
          sb.from("gallery_items").select("*").order("sort_order"),
          sb.from("text_overrides").select("*"),
          sb.from("site_settings").select("*"),
        ]);
        return NextResponse.json({
          portfolio: portfolio.data ?? [],
          gallery: gallery.data ?? [],
          overrides: overrides.data ?? [],
          settings: settings.data ?? [],
        });
      }

      case "upsert-portfolio": {
        const { error } = await sb.from("portfolio_items").upsert(payload.item as Record<string, unknown>);
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json({ ok: true });
      }

      case "delete-portfolio": {
        const { error } = await sb.from("portfolio_items").delete().eq("id", payload.id as string);
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json({ ok: true });
      }

      case "upsert-gallery": {
        const { error } = await sb.from("gallery_items").upsert(payload.item as Record<string, unknown>);
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json({ ok: true });
      }

      case "delete-gallery": {
        const { error } = await sb.from("gallery_items").delete().eq("id", payload.id as string);
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json({ ok: true });
      }

      case "save-text-overrides": {
        const locale = payload.locale as string;
        const data = payload.data as Record<string, unknown>;
        const { error } = await sb.from("text_overrides").upsert({ locale, data });
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json({ ok: true });
      }

      case "save-setting": {
        const key = payload.key as string;
        const value = payload.value as string;
        const { error } = await sb.from("site_settings").upsert({ key, value });
        if (error) return NextResponse.json({ error: error.message }, { status: 500 });
        return NextResponse.json({ ok: true });
      }

      case "upload-image": {
        const base64 = payload.base64 as string;
        const filename = payload.filename as string;
        const match = base64.match(/^data:([^;]+);base64,(.+)$/);
        if (!match) {
          return NextResponse.json({ error: "Invalid base64" }, { status: 400 });
        }
        const contentType = match[1];
        const buffer = Buffer.from(match[2], "base64");
        const path = `uploads/${Date.now()}-${filename}`;

        const { error: uploadError } = await sb.storage
          .from("site-assets")
          .upload(path, buffer, { contentType, upsert: true });

        if (uploadError) {
          return NextResponse.json({ error: uploadError.message }, { status: 500 });
        }

        const { data: urlData } = sb.storage.from("site-assets").getPublicUrl(path);
        return NextResponse.json({ url: urlData.publicUrl });
      }

      default:
        return NextResponse.json({ error: "Unknown action" }, { status: 400 });
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
