import { NextResponse, type NextRequest } from "next/server";
import { appointmentSchema } from "@/schemas/appointment";
import { rateLimit } from "@/lib/rate-limit";
import { deliverAppointment } from "@/lib/appointments";

const NO_STORE = { "cache-control": "no-store" };
const MAX_BODY_BYTES = 4 * 1024;

function clientKey(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  const ip = fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  return `appt:${ip}`;
}

function json(body: unknown, status: number, extra: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { ...NO_STORE, ...extra } });
}

export async function POST(req: NextRequest) {
  // 5 requests per 10 minutes per client.
  const limit = rateLimit(clientKey(req), 5, 10 * 60 * 1000);
  if (!limit.allowed) {
    return json(
      {
        ok: false,
        error: "rate_limited",
        message: "Too many requests. Please try again later or call the appointment team.",
      },
      429,
      { "retry-after": String(limit.retryAfterSeconds) },
    );
  }

  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return json({ ok: false, error: "unsupported_media_type", message: "Expected JSON." }, 415);
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "payload_too_large", message: "Request is too large." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "invalid_json", message: "Invalid request." }, 400);
  }

  const parsed = appointmentSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return json({ ok: false, error: "validation_error", fieldErrors }, 422);
  }

  // Honeypot filled → pretend success-less acceptance without delivering.
  if (parsed.data.company) {
    return json({ ok: false, error: "rejected", message: "Request could not be processed." }, 400);
  }

  const result = await deliverAppointment(parsed.data);

  if (result.status === "not-configured") {
    // Development-only flow: validated but NOT delivered. The client must not
    // present this as a confirmed or received appointment.
    return json(
      {
        ok: true,
        mode: "development",
        delivered: false,
        message:
          "Development mode: your details passed validation but were not sent to the hospital. No appointment has been requested.",
      },
      202,
    );
  }

  if (result.status === "failed") {
    return json(
      {
        ok: false,
        error: "delivery_failed",
        message: "We couldn't send your request. Please try again or call the appointment team.",
      },
      502,
    );
  }

  return json({ ok: true, mode: "live", delivered: true, reference: result.reference.slice(0, 8).toUpperCase() }, 201);
}

export function GET() {
  return json({ ok: false, error: "method_not_allowed" }, 405, { allow: "POST" });
}
