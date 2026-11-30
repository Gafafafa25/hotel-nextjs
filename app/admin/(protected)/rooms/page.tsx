import RoomForm from "@/app/components/RoomForm";
import {getCurrentAdmin} from "@/app/lib/admin-auth";
import {notFound} from "next/navigation";

export default async function roomsPage() {

    return (
        <div>
            <RoomForm/>
        </div>
    )
}