import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { I18nProvider, useI18n } from '@/i18n/I18nProvider';
import { router } from '@/routes';
import { setActiveLocale } from '@/services/api';

function LocaleSync() {
  const { locale } = useI18n();
  useEffect(() => {
    setActiveLocale(locale);
  }, [locale]);
  return null;
}

export default function App() {
  return (
    <I18nProvider>
      <LocaleSync />
      <RouterProvider router={router} />
    </I18nProvider>
  );
}
