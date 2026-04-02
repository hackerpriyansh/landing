import {getRequestConfig} from 'next-intl/server';

const locales = ['en', 'ko'];

export default getRequestConfig(async ({requestLocale}) => {
  // In next-intl v4, requestLocale is a promise that needs to be awaited
  const locale = await requestLocale;
  
  // Validate locale or fallback to default
  const activeLocale = locale && locales.includes(locale) ? locale : 'en';

  return {
    locale: activeLocale,
    messages: (await import(`../messages/${activeLocale}.json`)).default
  };
});
