"use client";

import React, { useMemo, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { getPhoneHref, getWhatsAppHref, siteConfig } from "@/config/site";
import { EditorialReveal } from "@/components/MotionPrimitives";

interface FormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  request: string;
}

type FieldErrors = Partial<Record<keyof FormState | "generic", string>>;

const TIME_SLOTS = [
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
  "22:30",
  "23:00",
];

function isWithinHours(time: string): boolean {
  const parts = time.split(":");
  if (parts.length !== 2) return false;
  const hh = Number(parts[0]);
  const mm = Number(parts[1]);
  if (Number.isNaN(hh) || Number.isNaN(mm)) return false;
  const mins = hh * 60 + mm;
  return (mins >= 720 && mins <= 930) || (mins >= 1140 && mins <= 1410);
}

export function BookTableClient() {
  const t = useTranslations("book");
  const commonT = useTranslations("common");
  const footerT = useTranslations("footer");

  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "+91 ",
    date: todayStr,
    time: "19:30",
    guests: "4",
    occasion: "Family dinner",
    request: "",
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key] || errors.generic) {
      setErrors((prev) => ({ ...prev, [key]: undefined, generic: undefined }));
    }
  }

  function validateClient(): FieldErrors {
    const next: FieldErrors = {};
    if (!form.name.trim()) next.name = t("errors.name");

    const rawDigits = form.phone.replace(/\D/g, "");
    const mobile10 =
      rawDigits.startsWith("91") && rawDigits.length === 12
        ? rawDigits.slice(2)
        : rawDigits;
    if (!/^[6-9]\d{9}$/.test(mobile10)) {
      next.phone = t("errors.phone");
    }

    if (!form.date || form.date < todayStr) {
      next.date = t("errors.date");
    }

    if (!isWithinHours(form.time)) {
      next.time = t("errors.time");
    }

    const guestCount = Number(form.guests);
    if (Number.isNaN(guestCount) || guestCount < 1 || guestCount > 12) {
      next.guests = t("errors.guests");
    }

    return next;
  }

  function scrollToErrorField(firstKey: keyof FormState) {
    const idMap: Record<keyof FormState, string> = {
      name: "bk-name",
      phone: "bk-phone",
      date: "bk-date",
      time: "bk-time",
      guests: "bk-guests",
      occasion: "bk-occasion",
      request: "bk-request",
    };
    const el = document.getElementById(idMap[firstKey]);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.focus({ preventScroll: true });
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const clientErrors = validateClient();
    const errorKeys = Object.keys(clientErrors) as (keyof FormState)[];
    if (errorKeys.length > 0) {
      setErrors(clientErrors);
      if (errorKeys[0]) scrollToErrorField(errorKeys[0]);
      return;
    }

    setSubmitting(true);
    setErrors({});

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          date: form.date,
          time: form.time,
          guests: Number(form.guests),
          occasion: form.occasion,
          request: form.request,
        }),
      });

      const data = (await res.json()) as {
        ok: boolean;
        bookingId?: string;
        field?: keyof FormState | "generic";
      };

      if (!res.ok || !data.ok) {
        const field = data.field || "generic";
        setErrors({ [field]: t(`errors.${field}`) });
        if (field !== "generic") scrollToErrorField(field);
        return;
      }

      setBookingId(data.bookingId || "ME-CONFIRMED");
    } catch {
      setErrors({ generic: t("errors.generic") });
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappSummaryHref = getWhatsAppHref(
    `Namaste Maison Ember, I have requested a table (${bookingId ?? "New"}): Name: ${form.name}, Phone: ${form.phone}, Date: ${form.date}, Time: ${form.time}, Guests: ${form.guests}, Occasion: ${form.occasion}. ${form.request ? `Request: ${form.request}` : ""}`
  );

  const isLargeGroup = Number(form.guests) >= 13;

  return (
    <section className="editorial-section bg-background">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Form + External Partner Placeholder */}
          <div className="lg:col-span-7 space-y-10">
            <EditorialReveal>
              <div className="border border-border bg-surface/60 p-6 sm:p-10">
                {bookingId ? (
                  <div role="status" aria-live="polite" className="py-4 space-y-6">
                    <div className="inline-flex h-12 w-12 items-center justify-center border border-accent text-accent">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-3">
                      <p className="ui-label text-accent">{bookingId}</p>
                      <h2 className="font-serif text-3xl sm:text-4xl font-light">
                        {t("success")}
                      </h2>
                      <div className="border border-border bg-background/60 p-4 text-sm text-text-muted space-y-1">
                        <p className="text-text-primary">
                          {form.name} · {form.guests} guests
                        </p>
                        <p>
                          {form.date} · {form.time} · {form.occasion}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={whatsappSummaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-brass gap-2"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        {t("whatsappButton")}
                      </a>
                      <button
                        type="button"
                        onClick={() => setBookingId(null)}
                        className="btn-brass-outline"
                      >
                        {t("bookAnother")}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    <div className="space-y-2 border-b border-border pb-5">
                      <p className="ui-label text-accent">{t("formEyebrow")}</p>
                      <h2 className="font-serif text-2xl sm:text-3xl font-light">
                        {t("formTitle")}
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="bk-name" className="ui-label text-text-muted block">
                          {t("nameLabel")}
                        </label>
                        <input
                          id="bk-name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => updateField("name", e.target.value)}
                          placeholder={t("namePlaceholder")}
                          aria-invalid={Boolean(errors.name)}
                          className="w-full min-h-[44px] bg-background border border-border px-4 py-3 text-[16px] text-text-primary placeholder:text-text-muted/60 focus:border-accent"
                        />
                        {errors.name && (
                          <p className="text-sm text-terracotta">{errors.name}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="bk-phone" className="ui-label text-text-muted block">
                          {t("phoneLabel")}
                        </label>
                        <input
                          id="bk-phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => updateField("phone", e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          aria-invalid={Boolean(errors.phone)}
                          className="w-full min-h-[44px] bg-background border border-border px-4 py-3 text-[16px] text-text-primary placeholder:text-text-muted/60 focus:border-accent"
                        />
                        {errors.phone && (
                          <p className="text-sm text-terracotta">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="bk-date" className="ui-label text-text-muted block">
                          {t("dateLabel")}
                        </label>
                        <input
                          id="bk-date"
                          type="date"
                          min={todayStr}
                          value={form.date}
                          onChange={(e) => updateField("date", e.target.value)}
                          aria-invalid={Boolean(errors.date)}
                          className="w-full min-h-[44px] bg-background border border-border px-4 py-3 text-[16px] text-text-primary focus:border-accent"
                        />
                        {errors.date && (
                          <p className="text-sm text-terracotta">{errors.date}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="bk-time" className="ui-label text-text-muted block">
                          {t("timeLabel")}
                        </label>
                        <select
                          id="bk-time"
                          value={form.time}
                          onChange={(e) => updateField("time", e.target.value)}
                          aria-invalid={Boolean(errors.time)}
                          className="w-full min-h-[44px] bg-background border border-border px-4 py-3 text-base text-text-primary focus:border-accent"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                        {errors.time && (
                          <p className="text-xs text-terracotta">{errors.time}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="bk-guests" className="ui-label text-text-muted block">
                          {t("guestsLabel")}
                        </label>
                        <select
                          id="bk-guests"
                          value={form.guests}
                          onChange={(e) => updateField("guests", e.target.value)}
                          aria-invalid={Boolean(errors.guests)}
                          className="w-full min-h-[44px] bg-background border border-border px-4 py-3 text-base text-text-primary focus:border-accent"
                        >
                          {Array.from({ length: 12 }, (_, idx) => idx + 1).map((n) => (
                            <option key={n} value={String(n)}>
                              {n}
                            </option>
                          ))}
                          <option value="13">13+</option>
                        </select>
                        {errors.guests && (
                          <p className="text-xs text-terracotta">{errors.guests}</p>
                        )}
                      </div>
                    </div>

                    {isLargeGroup && (
                      <div className="border border-accent/60 bg-surface p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-sm text-text-primary">{t("largeGroupHint")}</p>
                        <Link href="/private-events" className="btn-brass-outline shrink-0">
                          {t("largeGroupLink")}
                        </Link>
                      </div>
                    )}

                    <div className="space-y-2">
                      <label htmlFor="bk-occasion" className="ui-label text-text-muted block">
                        {t("occasionLabel")}
                      </label>
                      <select
                        id="bk-occasion"
                        value={form.occasion}
                        onChange={(e) => updateField("occasion", e.target.value)}
                        className="w-full min-h-[44px] bg-background border border-border px-4 py-3 text-base text-text-primary focus:border-accent"
                      >
                        <option value="Family dinner">{t("occasions.family")}</option>
                        <option value="Birthday">{t("occasions.birthday")}</option>
                        <option value="Anniversary">{t("occasions.anniversary")}</option>
                        <option value="Business">{t("occasions.business")}</option>
                        <option value="Other">{t("occasions.other")}</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="bk-request" className="ui-label text-text-muted block">
                        {t("requestLabel")}
                      </label>
                      <textarea
                        id="bk-request"
                        rows={3}
                        value={form.request}
                        onChange={(e) => updateField("request", e.target.value)}
                        placeholder={t("requestPlaceholder")}
                        className="w-full bg-background border border-border px-4 py-3 text-base text-text-primary placeholder:text-text-muted/60 focus:border-accent"
                      />
                    </div>

                    {errors.generic && (
                      <p className="text-sm text-terracotta">{errors.generic}</p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-brass w-full sm:w-auto disabled:opacity-60"
                    >
                      {submitting ? t("submitting") : t("submit")}
                    </button>
                  </form>
                )}
              </div>
            </EditorialReveal>

            {/* External Booking Widget Placeholder */}
            <EditorialReveal delay={0.1}>
              <div className="border border-dashed border-border bg-surface/40 p-6 sm:p-8 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <p className="ui-label text-accent">{t("widgetEyebrow")}</p>
                  <span className="text-xs text-text-muted">
                    {siteConfig.bookingWidgets.providerLabel}
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-light">{t("widgetTitle")}</h2>
                <p className="text-sm text-text-muted leading-relaxed">
                  {t("widgetNote")}
                </p>
              </div>
            </EditorialReveal>
          </div>

          {/* Right: Dress code, Cancellation, Hours, Call/WhatsApp */}
          <aside className="lg:col-span-5 space-y-8">
            <EditorialReveal delay={0.12} className="border border-border bg-surface p-8 space-y-6">
              <h2 className="font-serif text-3xl font-light">{t("notesTitle")}</h2>
              <div className="brass-divider" />

              <div className="space-y-2">
                <p className="ui-label text-accent">{t("dressTitle")}</p>
                <p className="text-base text-text-muted leading-relaxed">
                  {t("dressText")}
                </p>
              </div>

              <div className="space-y-2">
                <p className="ui-label text-accent">{t("cancelTitle")}</p>
                <p className="text-base text-text-muted leading-relaxed">
                  {t("cancelText")}
                </p>
              </div>

              <div className="space-y-2">
                <p className="ui-label text-accent">{t("hoursTitle")}</p>
                <p className="text-sm text-text-muted">
                  {footerT("lunch")}: {siteConfig.hours.lunch}
                </p>
                <p className="text-sm text-text-muted">
                  {footerT("dinner")}: {siteConfig.hours.dinner}
                </p>
              </div>

              <div className="brass-divider" />

              <div className="flex flex-col gap-3">
                <a href={getPhoneHref()} className="btn-brass">
                  {commonT("callUs")} · {siteConfig.phone}
                </a>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brass-outline gap-2"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {commonT("whatsappUs")}
                </a>
              </div>
            </EditorialReveal>
          </aside>
        </div>
      </div>
    </section>
  );
}
