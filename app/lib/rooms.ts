import {pool} from "@/app/lib/db";

export async function getRooms() {
    const result = await pool.query('SELECT * FROM rooms')
    return result.rows;
}

export async function getAvailableRooms(checkIn: string, checkOut: string, guests: number) {
    const result = await pool.query(
        'SELECT r.* ' +
        'FROM rooms r ' +
        'LEFT JOIN reservations res ' +
        'ON r.id = res.room_id ' +
        'AND res.check_in < $2::date ' +
        'AND res.check_out > $1::date ' +
        'WHERE res.id IS NULL ' +
        'AND r.max_guests >= $3', [checkIn, checkOut, guests]
    )
    return result.rows;
}

export async function isAvailableRoom(checkIn: string, checkOut: string, roomId: number) {
    const result = await pool.query(
        'SELECT * ' +
        'FROM reservations res ' +
        'WHERE res.room_id = $1 ' +
        'AND res.check_in < $3::date ' +
        'AND res.check_out > $2::date', [roomId, checkIn, checkOut]
    )
    // return !result. rows[0]
    return result.rows[0] ? false : true
}

export async function getRoomsByIds(room_ids: number[]) {
    const result = await pool.query(
        'SELECT * FROM rooms ' +
        'WHERE rooms.id = ANY($1)', [room_ids]
    )
    return result.rows;
}

export async function getRoom(room_id: number) {
    const result = await pool.query(
        'SELECT * FROM rooms ' +
        'WHERE id = $1', [room_id]
    )
    return result.rows
}

export async function addRoom(room_number: string, name: string, description: string, price: number, maxGuests: number, image: string[], amenities: string[]) {
    const result = await pool.query('INSERT INTO rooms (room_number, name, description, price, max_guests, image, amenities) ' +
        'VALUES ($1, $2, $3, $4, $5, $6::text[], $7::text[]) ' +
        'RETURNING *', [room_number, name, description, price, maxGuests, image, amenities]
    )
    return result.rows[0]
}