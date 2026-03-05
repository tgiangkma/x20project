import { prisma } from "@/lib/prisma"
import { Utensils, Plus } from "lucide-react"
import { GuestMealClient } from "./components/GuestMealClient"
import { addGuestMeal } from "./actions"

export default async function GuestsPage() {
    const departments = await prisma.department.findMany({
        where: { delete_status: 1 },
        orderBy: { name: 'asc' }
    })

    const guestMeals = await prisma.guestMealRegistration.findMany({
        where: { delete_status: 1 },
        include: {
            department: { select: { name: true } },
            user: { select: { email: true } }
        },
        orderBy: {
            date: 'desc'
        }
    })

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 w-full">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden p-6">
                <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mr-4 border border-indigo-100">
                        <Utensils className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Suất ăn Mời Khách</h2>
                        <p className="text-sm text-slate-500">Khai báo lưu lượng khách cần phục vụ cơm trưa theo từng phòng ban cụ thể</p>
                    </div>
                </div>

                <form action={addGuestMeal} className="bg-slate-50/50 p-6 rounded-xl border border-slate-100 grid md:grid-cols-5 gap-4 items-end">
                    <div className="col-span-1">
                        <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">Chọn ngày</label>
                        <input
                            required
                            type="date"
                            name="date"
                            defaultValue={new Date().toISOString().split('T')[0]} // today ISO YYYY-MM-DD
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700"
                        />
                    </div>
                    <div className="col-span-1">
                        <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">Phòng ban bảo lãnh</label>
                        <select
                            required
                            name="departmentId"
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 text-slate-700"
                        >
                            <option value="">-- Chọn phòng --</option>
                            {departments.map((d: any) => (
                                <option key={d.id} value={d.id}>{d.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="col-span-1">
                        <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">T.Số suất khách</label>
                        <input
                            required
                            type="number"
                            min="1"
                            name="count"
                            defaultValue={1}
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700"
                        />
                    </div>
                    <div className="col-span-1 md:col-span-1">
                        <label className="block text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">Lý do / Tên Khách</label>
                        <input
                            type="text"
                            name="note"
                            placeholder="Vd: Tiếp đối tác"
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 font-medium text-slate-700 transition"
                        />
                    </div>
                    <div className="col-span-1">
                        <button type="submit" className="w-full flex justify-center items-center px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition-colors">
                            <Plus className="w-5 h-5 mr-1" />
                            Cập nhật
                        </button>
                    </div>
                </form>

                <GuestMealClient guestMeals={guestMeals} />
            </div>
        </div>
    )
}
