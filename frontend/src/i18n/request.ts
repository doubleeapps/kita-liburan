import {notFound} from 'next/navigation';
import {getRequestConfig} from 'next-intl/server';
import {locales, type Locale} from './config';

export default getRequestConfig(async ({requestLocale}) => {
  const locale = await requestLocale;
  console.log('Resolved locale from requestLocale:', locale);
  
  // Validate that the incoming `locale` parameter is valid
  if (!locale || !locales.includes(locale as any)) {
    console.log('Invalid locale in request.ts:', locale);
    notFound();
  }

  console.log('Importing messages for:', locale);
  const messages = (await import(`./messages/${locale}.json`)).default;
  console.log('Messages imported successfully for:', locale);
  
  return {
    locale, // Return locale as well if needed
    messages
  };
});
