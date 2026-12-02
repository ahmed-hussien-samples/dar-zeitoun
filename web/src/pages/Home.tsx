import {useEffect} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Header} from '@/components/header';
import {About, Hero, Visit} from '@/components/sections';
import {MenuSection} from '@/components/menu-section';
import {BookingSection} from '@/components/booking-form';

export default function Home() {
  const locale = useLocale();
  const f = useTranslations('footer');
  const t = useTranslations('meta');
  const brand = locale === 'ar' ? 'دار الزيتون' : 'Dar Zeitoun';
  useEffect(() => {
    document.title = t('title');
  }, [t]);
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
          <p>{f('rights')}</p>
          <p>{f('built')}</p>
        </div>
      </footer>
    </>
  );
}
