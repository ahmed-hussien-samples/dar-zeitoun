"use client";
import { useLocale, useTranslations } from "next-intl";
import { Languages } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function LanguageSwitch({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");
  const next = locale === "ar" ? "en" : "ar";
  return (
    <Link
      href={pathname}
      locale={next}
      hrefLang={next}
      lang={next}
      className={cn("inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium hover:bg-muted", className)}
    >
      <Languages className="size-4" aria-hidden />
      {t("language")}
    </Link>
  );
}
