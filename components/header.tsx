"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSwitch } from "./language-switch";
import { ThemeToggle } from "./theme-toggle";

export function Header({ brand }: { brand: string }) {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#about", label: t("about") },
    { href: "#menu", label: t("menu") },
    { href: "#visit", label: t("visit") },
  ];
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" className="flex items-center gap-2 font-display text-xl font-semibold">
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Leaf className="size-4" aria-hidden />
          </span>
          {brand}
        </a>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <LanguageSwitch className="hidden sm:inline-flex" />
          <ThemeToggle />
          <Button asChild size="sm" className="hidden md:inline-flex">
            <a href="#book">{t("book")}</a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-expanded={open}
            aria-label={open ? t("menuClose") : t("menuOpen")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>
      {open && (
        <div className="border-t bg-background md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-3" aria-label="Mobile">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 font-medium hover:bg-muted">
                {l.label}
              </a>
            ))}
            <LanguageSwitch className="sm:hidden" />
            <Button asChild className="mt-2">
              <a href="#book" onClick={() => setOpen(false)}>{t("book")}</a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
