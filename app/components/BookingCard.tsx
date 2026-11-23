"use client"


import {getTodayString} from "@/app/lib/search";

export default function BookingCard({name, passport, checkIn, checkOut, roomName, booked}: {
    name?: string,
    passport?: string,
    checkIn: string,
    checkOut: string,
    roomName: string,
    booked: string
}) {
    const formatDate = (dateStr: string) =>
        new Date(dateStr).toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        })

    const nights = Math.max(1, Math.round(
        (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
    ))

    const today = getTodayString()
    const date = new Date(checkIn).toLocaleDateString("sv-SE")

    return (
        <div className={date === today ? "bg-blue-100 border rounded-xl shadow-sm p-5 hover:shadow-md transition-shadow"
            : "bg-white border rounded-xl shadow-sm p-5 hover:shadow-md transition-shadow"}>
                <div className="flex justify-between gap-3 items-start">
                    <h2 className="font-bold text-lg">Room: {roomName}</h2>
                    <div className="flex items-center gap-3 text-sm mt-1">
                        {name && (<span className="text-indigo-500">{name}</span>)}
                        {passport && (<span>{passport}</span>)}
                        <span>{formatDate(checkIn)} — {formatDate(checkOut)}</span>
                        <span>Booked on {formatDate(booked)}</span>
                        <span>Nights {nights}</span>
                    </div>
                </div>
        </div>
    )
}