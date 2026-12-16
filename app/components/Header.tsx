import Link from "next/link";
// import Image from "next/image";
import {siteConfig} from "@/config/site.config";
import {layoutConfig} from "@/config/layout.config";
import {getCurrentAdmin} from "@/app/lib/admin-auth";
import LogoutButton from "@/app/components/LogoutButton";
import {getCurrentGuest} from "@/app/lib/guest";
import AccountLogoutButton from "@/app/components/AccountLogoutButton";
import {getTranslations} from "next-intl/server";
import LocalSwitcher from "@/app/components/LocalSwitcher";


export default async function Header() {
    const admin = await getCurrentAdmin()
    const guest = await getCurrentGuest()

    const t = await getTranslations()

    const getNavItems = () => {
        return siteConfig.navItems.map((item) => {
            return <Link key={item.href}
                         href={item.href}
                         className="text-gray-700 hover:text-indigo-600 font-medium transition-colors duration-200"
            >{t(`nav.${item.label}`)}</Link>
        })
    }

    return (
        <header className="flex items-center justify-between px-6 py-4 bg-white border-b shadow-sm">
            <div className="flex items-center gap-2">
                {/*<Image src="/images/logo.png" alt={siteConfig.title} width={200} height={200}/>*/}
                <Link href="/" className="flex-shrink-0">
                    <span className="text-2xl font-bold text-indigo-600">{siteConfig.title}</span>
                </Link>
            </div>
            <nav className="flex items-center gap-6"
                 style={{height: `h-[${layoutConfig.headerHeight}]`}}>
                {getNavItems()}

                {admin ? <Link
                        href="/admin"
                        aria-label="bookings"
                        className="flex-shrink-0"
                    ><span className="flex-shrink-0 text-indigo-600">
                        {t(`header.access`)} {(admin.role).toUpperCase()} : </span>{(admin.login).toUpperCase()}</Link>
                    :
                    guest ? <Link
                            href="/account/bookings"
                            aria-label="bookings"
                            className="flex-shrink-0 text-indigo-600"
                        >{(guest.name).toUpperCase()}</Link>
                        :
                        <Link
                            href="/account"
                            aria-label="lk"
                            className="flex-shrink-0 text-indigo-600"
                        >{t(`header.login`)}</Link>
                }



                {admin && (<LogoutButton/>)}
                {guest && (<AccountLogoutButton/>)}
                <LocalSwitcher/>
            </nav>
        </header>
    )
}