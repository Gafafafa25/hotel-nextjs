import {NextResponse} from "next/server";
import {isAvailableRoom} from "@/app/lib/rooms";

export async function POST(request: Request) {
    let body: unknown

    try {
        body = await request.json()
    }
    catch {
        return NextResponse.json({status: 400, statusText: "Internal Server Error1"})
    }
    if (body === null || typeof body !== 'object') {
        return NextResponse.json({status: 400, statusText: "Internal Server Error2"})
    }
    if (!("checkIn" in body) || !("checkOut" in body) || !("room" in body)) {
        return NextResponse.json({status: 400, statusText: "Internal Server Error3"})
    }
    if (typeof body.checkIn !== "string" || typeof body.checkOut !== "string" || typeof body.room !== "string") {
        return NextResponse.json({status: 400, statusText: "Internal Server Error4"})
    }

    const availability = await isAvailableRoom(body.checkIn, body.checkOut, Number(body.room))

    return NextResponse.json({ok: true, availability: availability})
}