"use client";

import React, { useMemo, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { EVENT_TYPES } from "@/content/events";
import { getWhatsAppHref } from "@/config/site";

interface EnquiryState {
  name: string;
  phone: string;
  date: string;
  guests: string;
  eventType: string;
  message: string;
}

export function PrivateEventsForm() {
  const t = useTranslations("events");
  const bookErr = useTranslations("book.errors");

  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const [form, setForm] = useState<EnquiryState>({
    name: "",
    phone: "+91 ",
    date: todayStr,
    guests: "20",
    eventType: EVENT_TYPES[0],
    message: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryState | "generic", string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  function updateField<K extends keyof EnquiryState>(key: K, val: EnquiryState[K]) {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key] || errors.generic) {
      setErrors((prev) => ({ ...prev, [key]: undefined, generic: undefined }));
    }
  }

  function scrollToErrorField(firstKey: keyof EnquiryState) {
    const idMap: Record<keyof EnquiryState, string> = {
      name: "ev-name",
      phone: "ev-phone",
      date: "ev-date",
      guests: "ev-guests",
      eventType: "ev-type",
      message: "ev-msg",
    };
    const el = document.getElementById(idMap[firstKey]);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.focus({ preventScroll: true });
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Partial<Record<keyof EnquiryState, string>> = {};

    if (!form.name.trim()) next.name = bookErr("name");
    const digits = form.phone.replace(/\D/g, "");
    const mobile10 =
      digits.startsWith("91") && digits.length === 12 ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(mobile10)) next.phone = bookErr("phone");
    if (!form.date || form.date < todayStr) next.date = bookErr("date");
    if (!form.guests.trim() || Number(form.guests) < 1) {
      next.guests = bookErr("guests");
    }

    const keys = Object.keys(next) as (keyof EnquiryState)[];
    if (keys.length > 0) {
      setErrors(next);
      if (keys[0]) scrollToErrorField(keys[0]);
      return;
    }

    setSubmitting(true);
    setErrors({});
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          date: form.date,
          guests: Number(form.guests),
          eventType: form.eventType,
          message: form.message,
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        enquiryId?: string;
        field?: keyof EnquiryState;
      };
      if (!res.ok || !data.ok) {
        if (data.field && data.field in form) {
          setErrors({ [data.field]: bookErr(data.field === "name" || data.field === "phone" || data.field === "date" || data.field === "guests" ? data.field : "generic") });
          scrollToErrorField(data.field);
        } else {
          setErrors({ generic: t("error") });
        }
        return;
      }
      setSubmittedRef(data.enquiryId || `ME-EVT-${Math.floor(1000 + Math.random() * 8999)}`);
    } catch {
      setErrors({ generic: t("error") });
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappEventHref = getWhatsAppHref(
    `Namaste Maison Ember, I have an event enquiry (${submittedRef ?? "New"}): ${form.name}, ${form.eventType}, Date: ${form.date}, Guests: ${form.guests}. ${form.message}`
  );

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-accent bg-surface p-8 sm:p-10 space-y-5"
      >
        <div className="inline-flex h-11 w-11 items-center justify-center border border-accent text-accent">
          <Check className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="ui-label text-accent">{submittedRef}</p>
        <h3 className="font-serif text-3xl font-light">{t("success")}</h3>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={whatsappEventHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brass gap-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {t("whatsappCta")}
          </a>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="btn-brass-outline"
          >
            {t("submit")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-border bg-surface p-6 sm:p-10 space-y-6"
    >
      <div className="space-y-2 border-b border-border pb-5">
        <h2 className="font-serif text-2xl sm:text-3xl font-light">
          {t("formTitle")}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor="ev-name" className="ui-label text-text-muted block">
            {t("nameLabel")}
          </label>
          <input
            id="ev-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="w-full min-h-[44px] bg-background border border-border px-4 py-3 text-[16px] text-text-primary focus:border-accent"
          />
          {errors.name && <p className="text-sm text-terracotta">{errors.name}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="ev-phone" className="ui-label text-text-muted block">
            {t("phoneLabel")}
          </label>
          <input
            id="ev-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className="w-full min-h-[44px] bg-background border border-border px-4 py-3 text-[16px] text-text-primary focus:border-accent"
          />
          {errors.phone && <p className="text-sm text-terracotta">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="space-y-2">
          <label htmlFor="ev-date" className="ui-label text-text-muted block">
            {t("dateLabel")}
          </label>
          <input
            id="ev-date"
            type="date"
            min={todayStr}
            value={form.date}
            onChange={(e) => updateField("date", e.target.value)}
            className="w-full min-h-[44px] bg-background border border-border px-4 py-3 text-base text-text-primary focus:border-accent"
          />
          {errors.date && <p className="text-xs text-terracotta">{errors.date}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="ev-guests" className="ui-label text-text-muted block">
            {t("guestsLabel")}
          </label>
          <input
            id="ev-guests"
            type="number"
            inputMode="numeric"
            min={1}
            max={200}
            value={form.guests}
            onChange={(e) => updateField("guests", e.target.value)}
            className="w-full min-h-[44px] bg-background border border-border px-4 py-3 text-[16px] text-text-primary focus:border-accent"
          />
          {errors.guests && <p className="text-sm text-terracotta">{errors.guests}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="ev-type" className="ui-label text-text-muted block">
            {t("typeLabel")}
          </label>
          <select
            id="ev-type"
            value={form.eventType}
            onChange={(e) => updateField("eventType", e.target.value)}
            className="w-full min-h-[44px] bg-background border border-border px-4 py-3 text-base text-text-primary focus:border-accent"
          >
            {EVENT_TYPES.map((evt) => (
              <option key={evt} value={evt}>
                {evt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="ev-msg" className="ui-label text-text-muted block">
          {t("messageLabel")}
        </label>
        <textarea
          id="ev-msg"
          rows={3}
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder={t("messagePlaceholder")}
          className="w-full bg-background border border-border px-4 py-3 text-base text-text-primary placeholder:text-text-muted/60 focus:border-accent"
        />
      </div>

      {errors.generic && (
        <p className="text-sm text-terracotta">{errors.generic}</p>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <button type="submit" disabled={submitting} className="btn-brass w-full sm:w-auto disabled:opacity-60">
          {t("submit")}
        </button>
        <a
          href={getWhatsAppHref("Namaste Maison Ember, I would like to ask about Private Events.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-brass-outline gap-2"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {t("whatsappCta")}
        </a>
      </div>
    </form>
  );
}
