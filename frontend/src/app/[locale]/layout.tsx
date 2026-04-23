import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n/config';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import '../globals.css';

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  console.log('Layout locale:', locale);
  
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as any)) {
    console.log('Locale not found in config, triggering notFound()');
    notFound();
  }

  // Receiving messages provided in `request.ts`
  console.log('Fetching messages...');
  const messages = await getMessages();
  console.log('Messages loaded successfully');

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <div className="app-wrapper">
            <Navbar />
            <main>{children}</main>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
