"use client"

import { useTransition } from "react"
import { deleteGuestMeal } from "../actions"
import { Trash2 } from "lucide-react"
import { format } from "date-fns"

export function GuestMealClient({
    guestMeals
}: {
    guestMeals: {
        id: string,
        count: number,
        date: Date,
        note: string | null,
        department: { name: string },
        user: { email: string | null }
    }[]
}) {
    const [isPending, startTransition] = useTransition()

    return (
        <div className="overflow-x-auto mt-6">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-100 text-slate-500">
                    <tr>
                        <th className="px-6 py-4 font-semibold w-24">STT</th>
                        <th className="px-6 py-4 font-semibold">Phòng ban</th>
                        <th className="px-6 py-4 font-semibold">Ngày ĐK</th>
                        <th className="px-6 py-4 font-semibold text-center">Số lượng suất</th>
                        <th className="px-6 py-4 font-semibold">Ghi chú</th>
                        <th className="px-6 py-4 font-semibold">Người báo</th>
                        <th className="px-6 py-4 font-semibold text-right">Xóa</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {guestMeals.length > 0 ? guestMeals.map((reg, i) => (
                        <tr key={reg.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="px-6 py-4 text-slate-400 font-medium">{i + 1}</td>
                            <td className="px-6 py-4 font-bold text-slate-700">{reg.department.name}</td>
                            <td className="px-6 py-4 text-emerald-600 font-medium">
                                {format(new Date(reg.date), 'dd/MM/yyyy')}
                            </td>
                            <td className="px-6 py-4 text-center">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                                    {reg.count} suất
                                </span>
                            </td>
                            <td className="px-6 py-4 text-slate-500 italic">
                                {reg.note || "-"}
                            </td>
                            <td className="px-6 py-4 text-slate-600 text-xs">
                                {reg.user.email}
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button
                                    disabled={isPending}
                                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    onClick={() => {
                                        if (confirm("Chắc chắn xóa phần đăng ký khách này? Báo cáo sẽ bị ảnh hưởng.")) {
                                            startTransition(() => {
                                                deleteGuestMeal(reg.id)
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
                            <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                                Chưa có dữ liệu báo suất khách.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}
