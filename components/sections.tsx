import { getTranslations } from "next-intl/server";
import { Clock, Flame, Mail, MapPin, Phone, Sprout, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { menuItems } from "@/lib/menu";

export function SectionHead({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      <h2 className="font-display mt-2 text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted-foreground">{text}</p>}
    </div>
  );
}

export async function Hero({ locale }: { locale: string }) {
  const t = await getTranslations("hero");
  const m = await getTranslations("menu");
  const picks = menuItems.filter((i) => i.popular);
  const facts = [
    { k: "years", v: "2009" },
    { k: "seats", v: "64" },
    { k: "dishes", v: String(menuItems.length) },
  ] as const;
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.25fr_1fr]">
      <div>
      <p className="text-sm font-semibold text-primary">{t("eyebrow")}</p>
      <h1 className="font-display mt-4 max-w-3xl text-4xl font-semibold leading-[1.15] sm:text-6xl sm:leading-[1.1]">
        {t("title")}
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">{t("text")}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg"><a href="#book">{t("cta")}</a></Button>
        <Button asChild size="lg" variant="outline"><a href="#menu">{t("secondary")}</a></Button>
      </div>
      <dl className="mt-12 grid max-w-xl grid-cols-3 border-y py-6">
        {facts.map((f) => (
          <div key={f.k}>
            <dd className="font-display text-3xl font-semibold text-primary sm:text-4xl">{f.v}</dd>
            <dt className="mt-1 text-sm text-muted-foreground">{t(`facts.${f.k}`)}</dt>
          </div>
        ))}
      </dl>
      </div>
      <Card className="p-6 sm:p-8">
        <p className="text-sm font-semibold text-primary">{t("picks")}</p>
        <ul className="mt-4 divide-y">
          {picks.map((i) => (
            <li key={i.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-semibold">{m(`items.${i.id}.name`)}</h3>
                <span className="shrink-0 font-semibold tabular-nums text-primary">{new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US").format(i.price)}</span>
              </div>
              <p className="mt-1 text-muted-foreground">{m(`items.${i.id}.desc`)}</p>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}

export async function About() {
  const t = await getTranslations("about");
  const points = [
    { k: "fresh", icon: Sprout },
    { k: "fire", icon: Flame },
    { k: "family", icon: Users },
  ] as const;
  return (
    <section id="about" className="border-t bg-muted">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionHead eyebrow={t("eyebrow")} title={t("title")} text={t("text")} />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {points.map(({ k, icon: Icon }) => (
            <Card key={k} className="p-6">
              <span className="grid size-10 place-items-center rounded-lg bg-primary text-primary-foreground">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{t(`points.${k}.title`)}</h3>
              <p className="mt-2 text-muted-foreground">{t(`points.${k}.text`)}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export async function Visit() {
  const t = await getTranslations("visit");
  return (
    <section id="visit" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHead eyebrow={t("eyebrow")} title={t("title")} />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <Card className="p-6">
          <MapPin className="size-5 text-primary" aria-hidden />
          <h3 className="mt-4 font-semibold">{t("address")}</h3>
          <p className="mt-2 text-muted-foreground">{t("addressValue")}</p>
        </Card>
        <Card className="p-6">
          <Clock className="size-5 text-primary" aria-hidden />
          <h3 className="mt-4 font-semibold">{t("hours")}</h3>
          <dl className="mt-2 space-y-3 text-muted-foreground">
            <div><dt className="text-foreground">{t("hoursRows.weekdays")}</dt><dd>{t("hoursRows.weekdaysValue")}</dd></div>
            <div><dt className="text-foreground">{t("hoursRows.weekend")}</dt><dd>{t("hoursRows.weekendValue")}</dd></div>
          </dl>
        </Card>
        <Card className="p-6">
          <Phone className="size-5 text-primary" aria-hidden />
          <h3 className="mt-4 font-semibold">{t("contact")}</h3>
          <p className="mt-2 text-muted-foreground" style={{ unicodeBidi: "plaintext" }}>{t("phone")}</p>
          <p className="mt-2 flex items-center gap-2 text-muted-foreground"><Mail className="size-4" aria-hidden /><span dir="ltr">{t("email")}</span></p>
        </Card>
      </div>
    </section>
  );
}
