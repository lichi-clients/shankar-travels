"use client";

import { createBrowserSupabaseClient } from "@/lib/supabase/client";

export async function uploadMediaFile(
  file: File,
  folder: "vehicles" | "tours" | "services" | "gallery"
): Promise<{ url: string; error?: string }> {
  const supabase = createBrowserSupabaseClient();
  if (!supabase) {
    return { url: "", error: "Supabase is not configured." };
  }

  const ext = (file.name.split(".").pop() || "webp").toLowerCase();
  const safeBase = file.name
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 40);
  const path = `${folder}/${Date.now()}-${safeBase || "upload"}.${ext}`;

  const { error } = await supabase.storage.from("media").upload(path, file, {
    cacheControl: "31536000",
    upsert: false,
  });

  if (error) {
    return { url: "", error: error.message };
  }

  const { data } = supabase.storage.from("media").getPublicUrl(path);
  return { url: data.publicUrl };
}
