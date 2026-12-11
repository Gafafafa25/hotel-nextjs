import {NextResponse} from "next/server";
import type {NextRequest} from "next/server"
import {getCurrentAdmin} from "@/app/lib/admin-auth";
import createMiddleware from "next-intl/middleware";
import {defaultLocale, locales} from "@/i18n";

const PATH_ROLE_MAP: Record<string, string[]> = {
    "/admin/employees": ["admin"],
    "/admin/rooms": ["admin", "manager"],
    "/admin/bookings": ["admin", "manager", "intern"]
}

const handleI18nRouting = createMiddleware({
    locales,
    defaultLocale,
    localePrefix: "as-needed" //убирает "en" для defaultLocale
})

export async function proxy(request: NextRequest) {
    const {pathname} = request.nextUrl
    const userRole= await getCurrentAdmin()

    if (pathname.startsWith("/admin")) {
        const matchedPath = Object.keys(PATH_ROLE_MAP).find((path) => pathname.startsWith(path))

        if (matchedPath) {
            const allowedRoles = PATH_ROLE_MAP[matchedPath]
            if (!userRole || !allowedRoles.includes(userRole.role)) {
                if (!userRole) {
                    return NextResponse.redirect(new URL("/login", request.url))
                }
                return new NextResponse("Forbidden", {status: 403})
            }
        }

        return NextResponse.next()
    }

    const response = handleI18nRouting(request)
    return response;
}

export const config = {
    matcher: [
        "/admin/:path*",
        "/((?!api|_next|_vercel|.*\\..*).*)"
    ]

}

