import {useEffect, useMemo} from 'react';
import {BrowserRouter, Navigate, Route, Routes, useParams} from 'react-router-dom';
import {NextIntlClientProvider} from 'next-intl';
import {ThemeProvider} from '@/components/theme-provider';
import Home from './pages/Home';
import en from '@/messages/en.json';
import ar from '@/messages/ar.json';

function LocaleRoot() {
  const {locale = ''} = useParams();
  const valid = locale === 'en' || locale === 'ar';
  const messages = useMemo(() => (locale === 'ar' ? ar : en), [locale]);
  useEffect(() => {
    if (!valid) return;
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [valid, locale]);
  if (!valid) return <Navigate to="/en" replace />;
  return (
    <NextIntlClientProvider locale={locale} messages={messages as any}>
      <ThemeProvider>
        <Home />
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route path="/" element={<Navigate to="/en" replace />} />
        <Route path="/:locale/*" element={<LocaleRoot />} />
      </Routes>
    </BrowserRouter>
  );
}
