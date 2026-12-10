import type { Metadata } from "next";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { PrivateEventsForm } from "@/components/PrivateEventsForm";
import { ReservationCtaBand } from "@/components/ReservationCtaBand";
import { JaliBackground } from "@/components/IndianMotifs";
import { EVENT_SPACES } from "@/content/events";
import { getPhoneHref, getWhatsAppHref, siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const isHi = params.locale === "hi";
  return createPageMetadata({
    locale: params.locale,
    path: "/private-events",
    title: isHi ? "प्राइवेट इवेंट्स और जश्न" : "Private Events and Celebrations",
    description: isHi
      ? "जन्मदिन, सालगिरह, किटी पार्टी, कॉर्पोरेट डिनर और रोका-सगाई की दावत के लिए बुकिंग।"
      : `Host birthdays, anniversaries, kitty parties, corporate dinners, small weddings and roka dinners at Maison Ember in ${siteConfig.city}.`,
  });
}

export default async function PrivateEventsPage({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const locale = await getLocale();
  const isHi = locale === "hi";
  const t = await getTranslations("events");

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <section className="editorial-section bg-background">
        <div className="editorial-container space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <EditorialReveal>
                <div className="relative aspect-[16/10] overflow-hidden border border-border bg-surface group mehrab-arch">
                  <Image
                    src="/images/private-salon.jpg"
                    alt={
                      isHi
                        ? "खास जश्न के लिए सजा प्राइवेट डाइनिंग रूम"
                        : "Private dining salon set with brass candlesticks"
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                  />
                </div>
              </EditorialReveal>
            </div>

            <EditorialReveal delay={0.1} className="lg:col-span-5 space-y-6">
              <p className="ui-label text-accent">{t("spacesEyebrow")}</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light">
                {t("spacesTitle")}
              </h2>
              <p className="text-base text-text-muted leading-relaxed">
                {t("subtitle")}
              </p>
              <div className="pt-2">
                <a
                  href={getWhatsAppHref("Namaste Maison Ember, I want to enquire about a private celebration.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brass gap-2"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {t("whatsappCta")}
                </a>
              </div>
            </EditorialReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
            {EVENT_SPACES.map((space, idx) => (
              <EditorialReveal
                key={space.id}
                delay={idx * 0.08}
                className="border border-border bg-surface/65 p-8 space-y-4"
              >
                <p className="ui-label text-accent">
                  {isHi ? space.capacityHi : space.capacity}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-light">
                  {isHi ? space.nameHi : space.name}
                </h3>
                <p className="text-base text-text-muted leading-relaxed">
                  {isHi ? space.descriptionHi : space.description}
                </p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative editorial-section bg-surface/40 border-t border-border overflow-hidden">
        <JaliBackground />
        <div className="relative z-10 editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <EditorialReveal className="lg:col-span-5 space-y-6">
              <div className="border border-accent bg-background/80 p-7 space-y-3">
                <p className="ui-label text-saffron">{t("voucherTitle")}</p>
                <p className="text-base text-text-muted leading-relaxed">
                  {t("voucherText")}
                </p>
              </div>
              <div className="space-y-2 text-base">
                <a
                  href={getPhoneHref()}
                  className="inline-flex items-center min-h-[44px] text-text-primary hover:text-accent transition-colors"
                >
                  {siteConfig.phone}
                </a>
                <p className="text-sm text-text-muted">{siteConfig.email}</p>
              </div>
            </EditorialReveal>

            <div className="lg:col-span-7">
              <PrivateEventsForm />
            </div>
          </div>
        </div>
      </section>

      <ReservationCtaBand />
    </>
  );
}
