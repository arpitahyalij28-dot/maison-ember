import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/config/site";

interface EnquiryPayload {
  name?: string;
  phone?: string;
  date?: string;
  guests?: number;
  eventType?: string;
  message?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as EnquiryPayload;
    const name = String(body.name ?? "").trim();
    const rawPhone = String(body.phone ?? "").replace(/\D/g, "");
    const phoneDigits =
      rawPhone.startsWith("91") && rawPhone.length === 12
        ? rawPhone.slice(2)
        : rawPhone;
    const date = String(body.date ?? "").trim();
    const guests = Number(body.guests ?? 0);
    const eventType = String(body.eventType ?? "Private Event").trim();
    const message = String(body.message ?? "").trim();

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
    if (Number.isNaN(guests) || guests < 1) {
      return NextResponse.json({ ok: false, field: "guests" }, { status: 400 });
    }

    const enquiryId = `ME-EVT-${Math.floor(1000 + Math.random() * 8999)}`;
    const emailSubject = `New Event Enquiry ${enquiryId} — ${name} (${guests} guests)`;
    const emailBody = [
      `Enquiry Reference: ${enquiryId}`,
      `Name: ${name}`,
      `Phone: +91 ${phoneDigits}`,
      `Date: ${date}`,
      `Guests: ${guests}`,
      `Event Type: ${eventType}`,
      `Message: ${message || "None"}`,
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
          console.error("[Maison Ember Enquiry — Resend error, logging enquiry]:", result.error);
          console.log({ to: toEmail, subject: emailSubject, text: emailBody });
        }
      } catch (sendErr) {
        console.error("[Maison Ember Enquiry — Resend threw, logging enquiry]:", sendErr);
        console.log({ to: toEmail, subject: emailSubject, text: emailBody });
      }
    } else {
      console.log("[Maison Ember Enquiry — RESEND_API_KEY not set, logging email]:");
      console.log({ to: toEmail, subject: emailSubject, text: emailBody });
    }

    return NextResponse.json({ ok: true, enquiryId });
  } catch (err) {
    console.error("Enquiry API error:", err);
    return NextResponse.json({ ok: false, field: "generic" }, { status: 500 });
  }
}
