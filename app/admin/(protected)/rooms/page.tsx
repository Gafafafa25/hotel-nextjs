// "use client"

import RoomForm from "@/app/components/RoomForm";
import {getCurrentAdmin} from "@/app/lib/admin-auth";
import {notFound} from "next/navigation";

export default async function roomsPage () {
// export default  function roomsPage () {
    const admin = await getCurrentAdmin()
    if (!admin) {
        notFound()
    }
    if (admin.role !== 'admin' || admin.role !== 'manager') {
        notFound()
    }

    return (
        <div>
            <RoomForm/>
        </div>
    )
}