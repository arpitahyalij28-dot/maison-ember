import React from "react";
import { EditorialReveal } from "@/components/MotionPrimitives";
import { JaliBackground, PaisleyMandalaDivider } from "@/components/IndianMotifs";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 md:pt-44 md:pb-24 border-b border-border bg-background overflow-hidden">
      <JaliBackground />
      <div className="relative z-10 editorial-container">
        <EditorialReveal className="max-w-3xl space-y-5">
          <p className="ui-label text-accent">{eyebrow}</p>
          <h1 className="font-serif page-title font-light tracking-[0.04em]">
            {title}
          </h1>
          <PaisleyMandalaDivider className="max-w-xs" />
          {subtitle && (
            <p className="text-base sm:text-lg text-text-muted max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </EditorialReveal>
      </div>
    </section>
  );
}
