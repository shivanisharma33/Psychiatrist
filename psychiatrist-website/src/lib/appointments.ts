import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { AppointmentData } from "@/schemas/appointment";

/**
 * Delivery adapters for appointment requests. The first configured one wins:
 *
 * 1. APPOINTMENT_WEBHOOK_URL   — POST JSON to a hospital-controlled HTTPS endpoint (CRM, EHR, Zapier…)
 * 2. RESEND_API_KEY + APPOINTMENT_EMAIL_TO (+ APPOINTMENT_EMAIL_FROM) — email the appointment team via Resend
 * 3. APPOINTMENT_DELIVERY=file — append to a local JSONL file (APPOINTMENT_FILE_PATH, default .data/appointments.jsonl).
 *    Intended for local testing / a single self-hosted server; read-only hosts (e.g. serverless) will fail safely.
 *
 * If none is configured the API reports `mode: "development"` and the UI never
 * shows a confirmation. Request bodies are never logged.
 */
export type DeliveryResult =
  | { status: "delivered"; reference: string; channel: "webhook" | "email" | "file" }
  | { status: "not-configured" }
  | { status: "failed" };

type Payload = ReturnType<typeof toPayload>;

function toPayload(data: AppointmentData, reference: string) {
  return {
    reference,
    fullName: data.fullName,
    mobile: `+91${data.mobile}`,
    preferredDate: data.preferredDate,
    consent: data.consent,
    email: data.email || null,
    bookingFor: data.bookingFor ?? null,
    consultationType: data.consultationType ?? null,
    area: data.area ?? null,
    topics: data.topics ?? [],
    preference: data.preference ?? null,
    preferredTime: data.preferredTime ?? null,
    submittedAt: new Date().toISOString(),
  };
}

export function deliveryChannel(): "webhook" | "email" | "file" | null {
  if (process.env.APPOINTMENT_WEBHOOK_URL) return "webhook";
  if (process.env.RESEND_API_KEY && process.env.APPOINTMENT_EMAIL_TO) return "email";
  if (process.env.APPOINTMENT_DELIVERY === "file") return "file";
  return null;
}

async function viaWebhook(payload: Payload): Promise<boolean> {
  const res = await fetch(process.env.APPOINTMENT_WEBHOOK_URL!, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...(process.env.APPOINTMENT_WEBHOOK_SECRET
        ? { authorization: `Bearer ${process.env.APPOINTMENT_WEBHOOK_SECRET}` }
        : {}),
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  return res.ok;
}

const labels: Record<string, Record<string, string>> = {
  bookingFor: { myself: "Myself", family: "A family member", someone: "Someone else" },
  consultationType: { first: "First consultation", followup: "Follow-up", unsure: "Not sure" },
  area: {
    mental: "Mental Health",
    emotional: "Emotional & Behavioural Health",
    womens: "Women's Mental Health",
    notsure: "Not sure yet",
    private: "Prefer to discuss with the doctor",
  },
  preference: { visit: "Visit Ashok Hospital", online: "Online Consultation", team: "Speak with the appointment team" },
  preferredTime: { morning: "Morning", afternoon: "Afternoon", evening: "Evening", flexible: "Flexible timing" },
};
const label = (group: string, v: string | null) => (v ? (labels[group]?.[v] ?? v) : "—");

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

async function viaEmail(payload: Payload): Promise<boolean> {
  const rows: [string, string][] = [
    ["Reference", payload.reference],
    ["Name", payload.fullName],
    ["Mobile", payload.mobile],
    ["Preferred date", payload.preferredDate],
    ["Email", payload.email ?? "Not provided"],
    ["Booking for", label("bookingFor", payload.bookingFor)],
    ["Consultation type", label("consultationType", payload.consultationType)],
    ["Area of support", label("area", payload.area) + (payload.topics.length ? " · " + payload.topics.join(", ") : "")],
    ["Consultation preference", label("preference", payload.preference)],
    ["Preferred time", label("preferredTime", payload.preferredTime)],
    ["Consent to contact", payload.consent ? "Yes" : "No"],
    ["Submitted", payload.submittedAt],
  ];
  const html = `<h2>New appointment request</h2><table>${rows
    .map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join(
      "",
    )}</table><p>This is a request, not a confirmed appointment. Please call the patient to confirm availability.</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: process.env.APPOINTMENT_EMAIL_FROM || "Appointments <onboarding@resend.dev>",
      to: process.env.APPOINTMENT_EMAIL_TO!.split(",").map((s) => s.trim()),
      // Subject deliberately contains no personal or clinical details.
      subject: `New appointment request ${payload.reference.slice(0, 8)}`,
      html,
    }),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  return res.ok;
}

async function viaFile(payload: Payload): Promise<boolean> {
  const file = process.env.APPOINTMENT_FILE_PATH || path.join(process.cwd(), ".data", "appointments.jsonl");
  await mkdir(path.dirname(file), { recursive: true });
  await appendFile(file, JSON.stringify(payload) + "\n", { encoding: "utf8", mode: 0o600 });
  return true;
}

export async function deliverAppointment(data: AppointmentData): Promise<DeliveryResult> {
  const channel = deliveryChannel();
  if (!channel) return { status: "not-configured" };

  const reference = crypto.randomUUID();
  const payload = toPayload(data, reference);
  try {
    const ok =
      channel === "webhook"
        ? await viaWebhook(payload)
        : channel === "email"
          ? await viaEmail(payload)
          : await viaFile(payload);
    return ok ? { status: "delivered", reference, channel } : { status: "failed" };
  } catch {
    return { status: "failed" };
  }
}
