import {Locale, locales} from "@/i18n";
import {getMessages, getTranslations} from "next-intl/server";
import {notFound} from "next/navigation";
import {NextIntlClientProvider} from "next-intl";
import Header from "@/app/components/Header";

export function generateStaticParams() {
    return locales.map((locale) => ({locale}))
}

export async function generateMetadata({params}: { params: Promise<{ locale: Locale }> }) {
    const {locale} = await params

    const t = await getTranslations({locale, namespace: 'common'})

    return {
        tittle: {
            template: `%s | ${t('home')}`,
            default: t('home'),
        }
    }
}


export default async function LocaleLayout({

                                               children,

                                               params,

                                           }: {

    children: React.ReactNode;

    params: Promise<{ locale: Locale }>;

}) {

    const {locale} = await params;


    if (!locales.includes(locale)) {

        notFound();

    }


    const messages = await getMessages();


    return (

        <html lang={locale}>

        <body>

        <NextIntlClientProvider messages={messages}>

            <Header/>

            {children}

        </NextIntlClientProvider>

        </body>

        </html>

    )
}