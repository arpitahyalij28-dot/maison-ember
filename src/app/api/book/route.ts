import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/config/site";

interface BookingPayload {
  name?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: number;
  occasion?: string;
  request?: string;
}

function isWithinHours(time: string): boolean {
  const parts = time.split(":");
  if (parts.length !== 2) return false;
  const hh = Number(parts[0]);
  const mm = Number(parts[1]);
  if (Number.isNaN(hh) || Number.isNaN(mm)) return false;
  const mins = hh * 60 + mm;
  const lunchValid = mins >= 12 * 60 && mins <= 15 * 60 + 30;
  const dinnerValid = mins >= 19 * 60 && mins <= 23 * 60 + 30;
  return lunchValid || dinnerValid;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as BookingPayload;
    const name = String(body.name ?? "").trim();
    const rawPhone = String(body.phone ?? "").replace(/\D/g, "");
    const phoneDigits = rawPhone.startsWith("91") && rawPhone.length === 12
      ? rawPhone.slice(2)
      : rawPhone;
    const date = String(body.date ?? "").trim();
    const time = String(body.time ?? "").trim();
    const guests = Number(body.guests ?? 0);
    const occasion = String(body.occasion ?? "Family dinner").trim();
    const request = String(body.request ?? "").trim();

    if (!name) {
      return NextResponse.json({ ok: false, field: "name" }, { status: 400 });
    }
    if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
      return NextResponse.json({ ok: false, field: "phone" }, { status: 400 });
    }
    const todayStr = new Date().toISOString().slice(0, 10);
    if (!date || date < todayStr) {
      return NextResponse.json({ ok: false, field: "date" }, { status: 400 });
    }
    if (!isWithinHours(time)) {
      return NextResponse.json({ ok: false, field: "time" }, { status: 400 });
    }
    if (Number.isNaN(guests) || guests < 1 || guests > 12) {
      return NextResponse.json({ ok: false, field: "guests" }, { status: 400 });
    }

    const bookingId = `ME-${Math.floor(100000 + Math.random() * 899999)}`;
    const emailSubject = `New Table Request ${bookingId} — ${name} (${guests} guests)`;
    const emailBody = [
      `Booking Reference: ${bookingId}`,
      `Name: ${name}`,
      `Phone: +91 ${phoneDigits}`,
      `Date: ${date}`,
      `Time: ${time}`,
      `Guests: ${guests}`,
      `Occasion: ${occasion}`,
      `Special Request: ${request || "None"}`,
    ].join("\n");

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.BOOKING_FROM_EMAIL || "bookings@maisonember.example";
    const toEmail = process.env.BOOKING_TO_EMAIL || siteConfig.email;

    if (apiKey) {
      try {
        const resend = new Resend(apiKey);
        const result = await resend.emails.send({
          from: fromEmail,
          to: toEmail,
          subject: emailSubject,
          text: emailBody,
        });
        if (result.error) {
          console.error("[Maison Ember Booking — Resend error, logging booking]:", result.error);
          console.log({ to: toEmail, subject: emailSubject, text: emailBody });
        }
      } catch (sendErr) {
        console.error("[Maison Ember Booking — Resend threw, logging booking]:", sendErr);
        console.log({ to: toEmail, subject: emailSubject, text: emailBody });
      }
    } else {
      console.log("[Maison Ember Booking — RESEND_API_KEY not set, logging email]:");
      console.log({ to: toEmail, subject: emailSubject, text: emailBody });
    }

    return NextResponse.json({ ok: true, bookingId });
  } catch (err) {
    console.error("Booking API error:", err);
    return NextResponse.json({ ok: false, field: "generic" }, { status: 500 });
  }
}
