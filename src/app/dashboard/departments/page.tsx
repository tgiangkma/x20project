import { prisma } from "@/lib/prisma"
import { Building2, Plus } from "lucide-react"
import { DepartmentListClient } from "./components/DepartmentListClient"
import { addDepartment } from "./actions"
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function DepartmentsPage() {
    const session = await auth()

    if (!session?.user?.id || session.user.role !== "ADMIN") {
        redirect("/dashboard")
    }
    const departments = await prisma.department.findMany({
        where: { delete_status: 1 },
        include: {
            _count: {
                select: { users: { where: { delete_status: 1 } } }
            }
        },
        orderBy: {
            name: 'asc'
        }
    })

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 w-full">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden p-6">
                <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mr-4 border border-indigo-100">
                        <Building2 className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Quản lý Phòng Ban</h2>
                        <p className="text-sm text-slate-500">Tạo, xóa và quản lý danh sách phòng ban trong công ty</p>
                    </div>
                </div>

                <form action={addDepartment} className="flex gap-4 items-end bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                    <div className="flex-1">
                        <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">Tên Phòng Ban Mới</label>
                        <input
                            required
                            type="text"
                            name="name"
                            placeholder="Vd: Phòng Kỹ Thuật"
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-medium text-slate-700 transition"
                        />
                    </div>
                    <button type="submit" className="flex items-center px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition-colors">
                        <Plus className="w-5 h-5 mr-1" />
                        Thêm mới
                    </button>
                </form>

                <DepartmentListClient departments={departments} />
            </div>
        </div>
    )
}
