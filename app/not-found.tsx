"use client"

import Link from "next/link";

export const metadata = {
    tittle: "404 - Page Not Found",
    description: "The requested page could not be found.",
    robots: { index: false, follow: false }
}

export default function NotFound() {
    return (
        <main className="flex flex-col items-center justify-center min-h-screen text-center">
            <h1 className="text-6xl text-blue-600">Not Found</h1>
            <p>The page could not be found.</p>
            <Link className="mt-4 px-4 bg-slate-600 text-white rounded hover:bg-slate-500"
                href="/">Go to homepage
            </Link>
        </main>
    )
}