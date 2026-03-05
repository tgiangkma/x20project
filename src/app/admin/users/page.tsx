import { prisma } from "@/lib/prisma"
import { Users as UsersIcon } from "lucide-react"
import { UserListClient } from "./components/UserListClient"

export default async function UsersPage() {
    const users = await prisma.user.findMany({
        where: { delete_status: 1 },
        orderBy: {
            email: 'asc'
        }
    })

    const departments = await prisma.department.findMany({
        where: { delete_status: 1 },
        orderBy: {
            name: 'asc'
        }
    })

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 w-full">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden p-6">
                <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mr-4 border border-indigo-100">
                        <UsersIcon className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Cấu hình Nhân sự</h2>
                        <p className="text-sm text-slate-500">Khai báo danh tính, và phân bổ nhân sự vào phòng ban tương ứng</p>
                    </div>
                </div>

                <UserListClient users={users} departments={departments} />
            </div>
        </div>
    )
}
