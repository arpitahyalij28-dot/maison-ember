"use client";

import React from "react";
import { Phone, MessageCircle, Calendar } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { getPhoneHref, getWhatsAppHref } from "@/config/site";

export function MobileQuickBar() {
  const pathname = usePathname();
  const commonT = useTranslations("common");
  const navT = useTranslations("nav");

  // Hide on Book a Table page as requested
  if (pathname === "/book-a-table") {
    return null;
  }

  return (
    <div
      role="navigation"
      aria-label="Mobile quick actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-accent/40 bg-background/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-3 divide-x divide-border">
        <a
          href={getPhoneHref()}
          className="flex items-center justify-center gap-1.5 min-h-[48px] px-2 text-[11px] uppercase tracking-[0.08em] text-accent active:bg-surface"
        >
          <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{commonT("callUs")}</span>
        </a>
        <a
          href={getWhatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 min-h-[48px] px-2 text-[11px] uppercase tracking-[0.08em] text-accent active:bg-surface"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{commonT("whatsappUs")}</span>
        </a>
        <Link
          href="/book-a-table"
          className="flex items-center justify-center gap-1.5 min-h-[48px] px-2 text-[11px] uppercase tracking-[0.08em] bg-accent text-[#15201B] font-medium"
        >
          <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{navT("book")}</span>
        </Link>
      </div>
    </div>
  );
}
