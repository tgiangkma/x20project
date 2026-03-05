"use client"

import { useTransition } from "react"
import { deleteDepartment } from "../actions"
import { Trash2 } from "lucide-react"

export function DepartmentListClient({ departments }: { departments: { id: string, name: string, _count: { users: number } }[] }) {
    const [isPending, startTransition] = useTransition()

    return (
        <div className="overflow-x-auto mt-6">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-100 text-slate-500">
                    <tr>
                        <th className="px-6 py-4 font-semibold w-24">STT</th>
                        <th className="px-6 py-4 font-semibold">Tên Phòng Ban</th>
                        <th className="px-6 py-4 font-semibold text-center">Số Nhân Viên</th>
                        <th className="px-6 py-4 font-semibold text-right">Hành động</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {departments.length > 0 ? departments.map((dept, i) => (
                        <tr key={dept.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="px-6 py-4 text-slate-400 font-medium">{i + 1}</td>
                            <td className="px-6 py-4 font-bold text-slate-700">{dept.name}</td>
                            <td className="px-6 py-4 text-center">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                                    {dept._count.users} người
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button
                                    disabled={isPending || dept._count.users > 0}
                                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed group relative"
                                    onClick={() => {
                                        if (confirm("Xác nhận xóa phòng ban này?")) {
                                            startTransition(() => {
                                                deleteDepartment(dept.id)
                                            })
                                        }
                                    }}
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </td>
                        </tr>
                    )) : (
                        <tr>
                            <td colSpan={4} className="px-6 py-12 text-center text-slate-400">
                                Chưa có phòng ban nào được tạo.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}
