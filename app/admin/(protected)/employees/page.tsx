import RegisterForm from "@/app/components/RegisterForm";
// import {getCurrentAdmin} from "@/app/lib/admin-auth";
// import {notFound} from "next/navigation";

export default async function employeesPage() {
    // const admin = await getCurrentAdmin()
    // if (!admin) {
    //     notFound()
    // }
    // if (admin.role !== 'admin') {
    //     notFound()
    // }

    return (
        <div>
            <RegisterForm/>
        </div>

    )
}