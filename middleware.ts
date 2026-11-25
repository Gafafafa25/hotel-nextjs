import {NextResponse} from "next/server";
// import {NextRequest, NextResponse} from "next/server";
import type {NextRequest} from "next/server"
import {getCurrentAdmin} from "@/app/lib/admin-auth";

const PATH_ROLE_MAP: Record<string, string[]> = {
    "/admin/employees": ["admin"],
    "admin/rooms": ["admin", "manager"],
    "admin/bookings": ["admin", "manager", "intern"]
}

export async function middleware(request: NextRequest) {
// export function middleware(request: NextRequest) {
    const {pathname} = request.nextUrl
    // const userRole = request.cookies.get("admin_session")?.value
    const userRole= await getCurrentAdmin()

    // console.log(userRole, " role")
    // console.log(pathname, " paath")

    // const matchedPath = Object.keys(PATH_ROLE_MAP).find((path) => pathname.startsWith(path, 1))
    const matchedPath = Object.keys(PATH_ROLE_MAP).find((path) => pathname.startsWith(path))

    if (matchedPath) {
        const allowedRoles = PATH_ROLE_MAP[matchedPath]
        if (!userRole || !allowedRoles.includes(userRole.role)) {
        // if (!userRole || !allowedRoles.includes(userRole)) {
            if (!userRole) {
                return NextResponse.redirect(new URL("/login", request.url))
            }
            return new NextResponse("Forbidden", {status: 403})
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: "/admin/:path*"
}