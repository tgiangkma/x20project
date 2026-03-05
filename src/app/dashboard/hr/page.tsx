import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { EmployeeClient } from "./components/EmployeeClient"
import { Briefcase, Users } from "lucide-react"

export default async function HRPage() {
    const session = await auth()

    if (!session?.user?.id || session.user.role !== "ADMIN") {
        redirect("/dashboard")
    }

    const [users, departments] = await Promise.all([
        prisma.user.findMany({
            where: { delete_status: 1 },
            include: { department: true },
            orderBy: { email: 'asc' }
        }),
        prisma.department.findMany({
            where: { delete_status: 1 },
            orderBy: { name: 'asc' }
        })
    ])

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center">
                        <Users className="w-6 h-6 mr-2 text-indigo-600" />
                        Quản lý Hồ sơ nhân sự
                    </h2>
                    <p className="text-slate-500 text-sm mt-1">
                        Thêm mới, cấu hình quyền và cập nhật thông tin nhân sự toàn hệ thống.
                    </p>
                </div>

                <div className="flex bg-white rounded-xl shadow-sm border border-slate-200 p-1.5 w-max">
                    <div className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-semibold flex items-center">
                        <Briefcase className="w-4 h-4 mr-2" />
                        Tổng: {users.length} nhân sự
                    </div>
                </div>
            </div>

            <EmployeeClient users={users} departments={departments} />
        </div>
    )
}
