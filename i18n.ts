import {getRequestConfig} from "next-intl/server";
import {notFound} from "next/navigation";

export const locales = ['en', 'ru'] as const;
export const defaultLocale = 'en' as const;

export type Locale = (typeof locales)[number]; //type Locale =  'en' | 'ru'

export default getRequestConfig(async ({locale}) => {

    if (!locale.includes(locale as Locale)) {
        notFound() //404 тут ?
    }

    return {
        messages: (await import(`./messages/${locale}.json`)).default
    }
})
