import {getCurrentAdmin} from "@/app/lib/admin-auth";
import {notFound, redirect} from "next/navigation";
import Sidebar from "@/app/components/Sidebar";
import {cookies} from "next/headers";

export default async function AdminLayout({children}: { children: React.ReactNode }) {


    // todo: const role = (await cookies().get(admin_session)?.value as | "admin" | "manager" | "intern" | undefined
    //  const role = (await cookies()).get("admin_session")?.value as | "admin" | "manager" | "intern" | undefined

    const admin = await getCurrentAdmin()
    // todo: убрать этот if
    if (!admin) {
        redirect('/admin/login')
    }

    // if(!role) redirect("/admin/login")
    //todo: ?  добавить + проверить путь для login:  if(!role) redirect("/login")


    return(
        <div className="flex min-h-screen">
            {/*<Sidebar role={role}/>*/}
            <Sidebar role={admin.role}/>
            <main className="flex-1 p-6">{children}</main>
        </div>
    )


}