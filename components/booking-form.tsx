"use client";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Label, Select, Textarea } from "@/components/ui/field";
import { SectionHead } from "./sections";
import { TIME_SLOTS, bookingSchema, todayISO } from "@/lib/booking";

type Errors = Partial<Record<string, string>>;

export function BookingSection() {
  const t = useTranslations("booking");
  const locale = useLocale();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [done, setDone] = useState({ name: "", date: "", time: "" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const parsed = bookingSchema.safeParse({ ...data, locale });
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setDone({ name: parsed.data.name, date: parsed.data.date, time: parsed.data.time });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  const err = (k: string) => (errors[k] ? t(`validation.${errors[k]}`) : null);
  const field = (k: string) => ({
    id: k,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-err` : undefined,
  });
  const Err = ({ k }: { k: string }) =>
    errors[k] ? <p id={`${k}-err`} className="mt-1.5 text-sm text-destructive">{err(k)}</p> : null;

  return (
    <section id="book" className="border-t bg-muted">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHead eyebrow={t("eyebrow")} title={t("title")} text={t("text")} />
          <p className="mt-6 text-sm text-muted-foreground">{t("stubNotice")}</p>
        </div>
        <Card className="p-6 sm:p-8">
          {status === "done" ? (
            <div role="status" className="py-6 text-center">
              <CheckCircle2 className="mx-auto size-10 text-primary" aria-hidden />
              <h3 className="font-display mt-4 text-2xl font-semibold">{t("successTitle")}</h3>
              <p className="mx-auto mt-2 max-w-sm text-muted-foreground">
                {t("successText", { name: done.name, date: new Date(done.date + "T12:00:00").toLocaleDateString(locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { dateStyle: "long" }), time: done.time })}
              </p>
              <Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>{t("another")}</Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="name">{t("fields.name")}</Label>
                <Input {...field("name")} autoComplete="name" className="mt-1.5" />
                <Err k="name" />
              </div>
              <div>
                <Label htmlFor="email">{t("fields.email")}</Label>
                <Input {...field("email")} type="email" autoComplete="email" dir="ltr" className="mt-1.5" />
                <Err k="email" />
              </div>
              <div>
                <Label htmlFor="phone">{t("fields.phone")}</Label>
                <Input {...field("phone")} type="tel" autoComplete="tel" dir="ltr" className="mt-1.5" />
                <Err k="phone" />
              </div>
              <div>
                <Label htmlFor="date">{t("fields.date")}</Label>
                <Input {...field("date")} type="date" min={todayISO()} dir="ltr" className="mt-1.5" />
                <Err k="date" />
              </div>
              <div>
                <Label htmlFor="time">{t("fields.time")}</Label>
                <Select {...field("time")} defaultValue="19:00" dir="ltr" className="mt-1.5">
                  {TIME_SLOTS.map((s) => <option key={s} value={s}>{s}</option>)}
                </Select>
                <Err k="time" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="guests">{t("fields.guests")}</Label>
                <Select {...field("guests")} defaultValue="2" className="mt-1.5">
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>{t("guestsOption", { count: n })}</option>
                  ))}
                </Select>
                <Err k="guests" />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="notes">{t("fields.notes")} <span className="font-normal text-muted-foreground">({t("fields.optional")})</span></Label>
                <Textarea id="notes" name="notes" className="mt-1.5" />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" size="lg" className="w-full" disabled={status === "sending"}>
                  {status === "sending" ? t("sending") : t("submit")}
                </Button>
                {status === "error" && <p role="alert" className="mt-3 text-sm text-destructive">{t("error")}</p>}
              </div>
            </form>
          )}
        </Card>
      </div>
    </section>
  );
}
