import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { startOfDay, startOfMonth, endOfMonth } from "date-fns"
import { DashboardClient } from "./components/DashboardClient"
import { LogOut, LayoutDashboard, UtensilsCrossed, CalendarDays, Coins } from "lucide-react"

export default async function DashboardPage() {
    const session = await auth()

    if (!session?.user?.id) {
        redirect("/login")
    }

    const now = new Date()
    const today = startOfDay(now)

    const isAfter10AM = now.getHours() >= 10

    const todayRegistration = await prisma.mealRegistration.findFirst({
        where: {
            userId: session.user.id,
            date: today,
            delete_status: 1
        }
    })

    const currentMonthStart = startOfMonth(now)
    const currentMonthEnd = endOfMonth(now)
    let monthRegistrations: any[] = []
    let totalCost = 0
    let totalMeals = 0

    if (session.user.role === "ADMIN") {
        monthRegistrations = await prisma.guestMealRegistration.findMany({
            where: {
                registeredBy: session.user.id,
                delete_status: 1,
                date: {
                    gte: currentMonthStart,
                    lte: currentMonthEnd
                }
            },
            include: { department: true },
            orderBy: { date: 'desc' }
        })

        totalMeals = monthRegistrations.reduce((acc, curr) => acc + curr.count, 0)
        totalCost = totalMeals * 15000
    } else {
        monthRegistrations = await prisma.mealRegistration.findMany({
            where: {
                userId: session.user.id,
                delete_status: 1,
                date: {
                    gte: currentMonthStart,
                    lte: currentMonthEnd
                }
            },
            orderBy: { date: 'desc' }
        })
        totalMeals = monthRegistrations.length
        totalCost = monthRegistrations.length * 15000
    }

    return (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

            {/* Interactive Action Card - Hidden for Admin */}
            {session.user.role !== "ADMIN" && (
                <div className="grid grid-cols-1">
                    <DashboardClient
                        isRegistered={!!todayRegistration}
                        isAfter10AM={isAfter10AM}
                        today={today.toISOString()}
                        userName={session.user.name || session.user.email?.split('@')[0] || ""}
                    />
                </div>
            )}

            {/* Stats Section */}
            <div>
                <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                    <CalendarDays className="w-5 h-5 mr-2 text-indigo-600" />
                    Số liệu tháng {new Date().getMonth() + 1}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                        <div className="relative z-10">
                            <p className="text-sm font-semibold text-slate-500 mb-1">Tổng suất báo bếp</p>
                            <div className="flex items-end space-x-2">
                                <p className="text-4xl font-black text-slate-800">{totalMeals}</p>
                                <p className="text-sm font-medium text-slate-400 mb-1">{session.user.role === "ADMIN" ? "suất khách" : "bữa trưa"}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl p-6 shadow-lg shadow-indigo-200 border border-indigo-500 relative overflow-hidden group text-white">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                        <div className="relative z-10 flex flex-col h-full justify-between">
                            <p className="text-sm font-medium text-indigo-100 flex items-center">
                                <Coins className="w-4 h-4 mr-1.5" /> Dự kiến chi phí
                            </p>
                            <div className="flex items-end space-x-2 mt-4">
                                <p className="text-4xl font-black">{totalCost.toLocaleString('vi-VN')}</p>
                                <p className="text-sm font-medium text-indigo-200 mb-1">VNĐ</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* History Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <h3 className="text-lg font-bold text-slate-800">Lịch sử đăng ký</h3>
                    <span className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-semibold text-slate-500 shadow-sm">
                        Tháng này
                    </span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 border-b border-slate-100 text-slate-500">
                            <tr>
                                <th className="px-6 py-4 font-semibold w-24 text-center">STT</th>
                                <th className="px-6 py-4 font-semibold">Tình trạng</th>
                                {session.user.role === "ADMIN" && <th className="px-6 py-4 font-semibold">Thông tin Khách</th>}
                                <th className="px-6 py-4 font-semibold">Ngày đăng ký</th>
                                <th className="px-6 py-4 font-semibold text-right">Chi phí ước tính</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {monthRegistrations.length > 0 ? (
                                monthRegistrations.map((reg: any, index: number) => (
                                    <tr key={reg.id} className="hover:bg-slate-50/80 transition-colors">
                                        <td className="px-6 py-4 text-center text-slate-400 font-medium">{index + 1}</td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-200/50">
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
                                                {session.user.role === "ADMIN" ? "Đã nhập hệ thống" : "Đã xác nhận"}
                                            </span>
                                        </td>
                                        {session.user.role === "ADMIN" && (
                                            <td className="px-6 py-4 font-medium text-slate-700">
                                                {reg.count} Khách / <span className="text-indigo-600 text-xs">{reg.department?.name}</span>
                                                <div className="text-xs text-slate-400 font-normal italic mt-0.5">{reg.note}</div>
                                            </td>
                                        )}
                                        <td className="px-6 py-4 font-medium text-slate-700">
                                            {new Date(reg.date).toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                        </td>
                                        <td className="px-6 py-4 text-right font-bold text-slate-900">
                                            {session.user.role === "ADMIN" ? (reg.count * 15000).toLocaleString('vi-VN') : "15.000"}đ
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="px-6 py-12 text-center text-slate-400">
                                        <div className="flex flex-col items-center justify-center">
                                            <UtensilsCrossed className="w-10 h-10 text-slate-200 mb-3" />
                                            <p>Chưa có lịch sử đăng ký nào trong tháng này.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

        </main>
    )
}
