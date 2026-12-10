"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/routing";
import { getWhatsAppHref } from "@/config/site";

export function FloatingWhatsApp() {
  const t = useTranslations("common");
  const pathname = usePathname();
  const isBookPage = pathname === "/book-a-table";

  // On mobile (< 768px), MobileQuickBar owns WhatsApp on all pages except Book a Table,
  // preventing floating button overlap. On Book a Table mobile, hide or only show on md+ so it never covers submit buttons.
  return (
    <a
      href={getWhatsAppHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsappUs")}
      className={`${
        isBookPage ? "hidden md:inline-flex" : "hidden md:inline-flex"
      } fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 items-center gap-2 min-h-[44px] min-w-[44px] border border-accent bg-surface-elevated/95 backdrop-blur-md px-4 py-2.5 text-accent shadow-lg transition-colors hover:bg-accent hover:text-[#15201B]`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="ui-label">{t("whatsappUs")}</span>
    </a>
  );
}
