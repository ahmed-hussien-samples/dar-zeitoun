"use client";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Leaf } from "lucide-react";
import { categories, menuItems, type Category } from "@/lib/menu";
import { SectionHead } from "./sections";
import { cn } from "@/lib/utils";

export function MenuSection() {
  const t = useTranslations("menu");
  const locale = useLocale();
  const [active, setActive] = useState<Category>("starters");
  const nf = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US");
  const items = menuItems.filter((i) => i.category === active);

  return (
    <section id="menu" className="border-t">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionHead eyebrow={t("eyebrow")} title={t("title")} text={t("note")} />
        <div role="tablist" aria-label={t("title")} className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              id={`tab-${c}`}
              aria-selected={active === c}
              aria-controls="menu-panel"
              onClick={() => setActive(c)}
              className={cn(
                "h-10 shrink-0 cursor-pointer rounded-lg border px-4 text-sm font-medium transition-colors",
                active === c ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-muted",
              )}
            >
              {t(`categories.${c}`)}
            </button>
          ))}
        </div>
        <ul id="menu-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-6 grid content-start gap-x-12 md:grid-cols-2">
          {items.map((i) => (
            <li key={i.id} className="border-b py-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-semibold">{t(`items.${i.id}.name`)}</h3>
                <span className="shrink-0 font-semibold tabular-nums text-primary">
                  {nf.format(i.price)} <span className="text-sm font-normal text-muted-foreground">{t("currency")}</span>
                </span>
              </div>
              <p className="mt-1 text-muted-foreground">{t(`items.${i.id}.desc`)}</p>
              {(i.vegetarian || i.popular) && (
                <p className="mt-2 flex flex-wrap gap-x-4 text-sm text-primary">
                  {i.vegetarian && <span className="inline-flex items-center gap-1"><Leaf className="size-3.5" aria-hidden />{t("vegetarian")}</span>}
                  {i.popular && <span>{t("popular")}</span>}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
