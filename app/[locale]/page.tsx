import { getTranslations, setRequestLocale } from "next-intl/server";
import { Header } from "@/components/header";
import { About, Hero, Visit } from "@/components/sections";
import { MenuSection } from "@/components/menu-section";
import { BookingSection } from "@/components/booking-form";
import { siteUrl } from "@/lib/site";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("meta");
  const f = await getTranslations("footer");
  const brand = locale === "ar" ? "دار الزيتون" : "Dar Zeitoun";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: brand,
    description: t("description"),
    url: `${siteUrl}/${locale}`,
    servesCuisine: ["Levantine", "Egyptian"],
    priceRange: "EGP 100-460",
    address: { "@type": "PostalAddress", addressLocality: "Alexandria", addressCountry: "EG" },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "13:00", closes: "23:30" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday", "Saturday"], opens: "13:00", closes: "01:00" },
    ],
    acceptsReservations: true,
  };

  return (
    <>
      <Header brand={brand} />
      <main>
        <Hero locale={locale} />
        <About />
        <MenuSection />
        <BookingSection />
        <Visit />
      </main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>{f("rights")}</p>
          <p>{f("built")}</p>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
