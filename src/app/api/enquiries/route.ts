import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  createAnonServerClient,
  createServiceRoleClient,
} from "@/lib/supabase/server";

const enquirySchema = z.object({
  tripType: z.string().min(2).max(80),
  pickup: z.string().trim().min(2, "Pickup location is required").max(160),
  destination: z.string().trim().min(2, "Destination is required").max(160),
  travelDate: z.string().min(4, "Travel date is required").max(40),
  returnDate: z.string().max(40).optional().or(z.literal("")),
  pickupTime: z.string().max(40).optional().or(z.literal("")),
  passengers: z.string().trim().min(1, "Passenger count is required").max(30),
  vehiclePreference: z.string().trim().min(2).max(120),
  tourPackage: z.string().max(160).optional().or(z.literal("")),
  name: z.string().trim().min(2, "Name is required").max(100),
  mobile: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .refine(
      (v) => /^(\+91)?[6-9]\d{9}$/.test(v),
      "Enter a valid 10-digit Indian mobile number"
    ),
  notes: z.string().max(600).optional().or(z.literal("")),
  website: z.string().max(120).optional().or(z.literal("")), // honeypot
});

// Simple per-IP sliding window rate limiter (5 requests / 10 minutes)
const rateBucket = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQ = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBucket.get(ip) || []).filter(
    (t) => now - t < WINDOW_MS
  );
  if (timestamps.length >= MAX_REQ) {
    rateBucket.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBucket.set(ip, timestamps);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many enquiry requests. Please call or WhatsApp us directly for immediate help.",
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message || "Invalid enquiry details.",
        },
        { status: 400 }
      );
    }

    // Honeypot triggered — pretend success silently without storing
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        mode: "filtered",
        dbSaved: false,
        enquiryId: "ST-FILTERED",
      });
    }

    const referenceId = `ST-${Date.now().toString().slice(-6)}`;
    let dbSaved = false;
    let mode: "supabase" | "seed-fallback" = "seed-fallback";

    if (isSupabaseConfigured()) {
      const supabase = createServiceRoleClient() || createAnonServerClient();
      if (supabase) {
        const { error } = await supabase.from("enquiries").insert({
          reference_code: referenceId,
          trip_type: parsed.data.tripType,
          tour_package: parsed.data.tourPackage || null,
          pickup: parsed.data.pickup,
          destination: parsed.data.destination,
          travel_date: parsed.data.travelDate,
          return_date: parsed.data.returnDate || null,
          pickup_time: parsed.data.pickupTime || null,
          passengers: parsed.data.passengers,
          vehicle_preference: parsed.data.vehiclePreference,
          name: parsed.data.name,
          mobile: parsed.data.mobile,
          notes: parsed.data.notes || null,
          status: "New",
          source_ip: ip,
        });

        if (!error) {
          dbSaved = true;
          mode = "supabase";
        } else {
          console.error("Supabase enquiry insert failed:", error.message);
        }
      }
    }

    return NextResponse.json({
      ok: true,
      mode,
      dbSaved,
      enquiryId: referenceId,
      data: {
        ...parsed.data,
        website: undefined,
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not process your request. Please try again." },
      { status: 500 }
    );
  }
}
