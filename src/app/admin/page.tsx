import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { startOfDay, startOfMonth, endOfMonth, endOfDay } from "date-fns"
import { AdminExportClient } from "./components/AdminExportClient"
import { DepartmentFilterClient } from "./components/DepartmentFilterClient"
import { ShieldAlert, Users, CalendarCheck, Coins, LayoutDashboard, ArrowLeft } from "lucide-react"

export default async function AdminPage(props: {
    searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const searchParams = await props.searchParams;
    const session = await auth()
    if (!session?.user || session.user.role !== "ADMIN") return null;

    const now = new Date()
    const todayStart = startOfDay(now)
    const todayEnd = endOfDay(now)

    const rawMonth = searchParams?.month as string
    const currentMonthStart = rawMonth ? startOfMonth(new Date(rawMonth)) : startOfMonth(now)
    const currentMonthEnd = rawMonth ? endOfMonth(new Date(rawMonth)) : endOfMonth(now)
    const filterDept = searchParams?.dept as string

    // Lấy danh sách phòng ban cho Filter
    const departments = await prisma.department.findMany({ where: { delete_status: 1 }, orderBy: { name: 'asc' } })

    // Hôm nay
    const todayWhere: any = { date: { gte: todayStart, lte: todayEnd }, delete_status: 1 }
    if (filterDept) {
        todayWhere.user = { departmentId: filterDept }
    }
    const todayRegistrations = await prisma.mealRegistration.findMany({
        where: todayWhere,
        include: { user: true }
    })

    const todayGuestWhere: any = { date: { gte: todayStart, lte: todayEnd }, delete_status: 1 }
    if (filterDept) {
        todayGuestWhere.departmentId = filterDept
    }
    const todayGuestMeals = await prisma.guestMealRegistration.findMany({ where: todayGuestWhere })
    const todayGuestCount = todayGuestMeals.reduce((acc: number, curr: any) => acc + curr.count, 0)
    const todayTotalCount = todayRegistrations.length + todayGuestCount

    // Báo cáo tháng
    const monthWhere: any = { date: { gte: currentMonthStart, lte: currentMonthEnd }, delete_status: 1 }
    if (filterDept) {
        monthWhere.user = { departmentId: filterDept }
    }
    const monthRegistrations = await prisma.mealRegistration.findMany({
        where: monthWhere,
        include: {
            user: { include: { department: true } }
        },
        orderBy: { date: 'asc' }
    })

    // Format cho biểu báo cáo
    const userStats: Record<string, { email: string, name: string, deptName: string, count: number, total: number }> = {}

    monthRegistrations.forEach((reg: any) => {
        const id = reg.userId
        if (!userStats[id]) {
            userStats[id] = {
                email: reg.user.email || 'N/A',
                name: reg.user.name || 'N/A',
                deptName: reg.user.department?.name || 'Trống',
                count: 0,
                total: 0
            }
        }
        userStats[id].count += 1
        userStats[id].total += 15000
    })

    const monthGuestWhere: any = { date: { gte: currentMonthStart, lte: currentMonthEnd }, delete_status: 1 }
    if (filterDept) {
        monthGuestWhere.departmentId = filterDept
    }
    const monthGuestMeals = await prisma.guestMealRegistration.findMany({
        where: monthGuestWhere,
        include: { department: true }
    })

    monthGuestMeals.forEach((guestMeal: any) => {
        const id = `guest_${guestMeal.departmentId}`
        if (!userStats[id]) {
            userStats[id] = {
                email: 'Khách',
                name: `Suất Khách`,
                deptName: guestMeal.department?.name || 'Trống',
                count: 0,
                total: 0
            }
        }
        userStats[id].count += guestMeal.count
        userStats[id].total += (15000 * guestMeal.count)
    })

    const statsArray = Object.values(userStats)
    const grandTotal = statsArray.reduce((acc, curr) => acc + curr.total, 0)
    const totalMeals = statsArray.reduce((acc, curr) => acc + curr.count, 0)

    return (
        <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-200/60 gap-4">
                <div>
                    <h2 className="text-lg font-bold text-slate-800 flex items-center">
                        Tổng quan hệ thống
                    </h2>
                </div>
                <DepartmentFilterClient departments={departments} currentDept={filterDept || ""} />
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Today Card */}
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 shadow-lg shadow-emerald-200/50 border border-emerald-400 relative overflow-hidden group text-white">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
                    <div className="relative z-10">
                        <p className="text-sm font-medium text-emerald-100 flex items-center mb-4">
                            <CalendarCheck className="w-4 h-4 mr-1.5" /> Báo bếp hôm nay
                        </p>
                        <div className="flex items-end space-x-2">
                            <p className="text-5xl font-black">{todayTotalCount}</p>
                            <p className="text-sm font-medium text-emerald-100 mb-1.5 flex flex-col justify-end pb-1">
                                <span>suất (NV: {todayRegistrations.length}, Khách: {todayGuestCount})</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Total Meals Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <p className="text-sm font-semibold text-slate-500 flex items-center mb-4">
                            <Users className="w-4 h-4 mr-1.5 text-blue-500" /> Tổng suất trong tháng
                        </p>
                        <div className="flex items-end space-x-2 text-slate-800">
                            <p className="text-4xl font-black">{totalMeals}</p>
                        </div>
                    </div>
                </div>

                {/* Revenue Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <p className="text-sm font-semibold text-slate-500 flex items-center mb-4">
                            <Coins className="w-4 h-4 mr-1.5 text-amber-500" /> Doanh thu dự kiến
                        </p>
                        <div className="flex items-end space-x-2 text-slate-800">
                            <p className="text-4xl font-black">{grandTotal.toLocaleString()}</p>
                            <p className="text-sm font-medium text-slate-400 mb-1">đ</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Report Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-50/50">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">Tổng hợp Báo cáo</h3>
                        <p className="text-sm text-slate-500 mt-1">Chi tiết thanh toán suất ăn theo từng nhân viên (Tháng {currentMonthStart.getMonth() + 1})</p>
                    </div>
                    <AdminExportClient data={statsArray} month={currentMonthStart.toISOString()} />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 border-b border-slate-100 text-slate-500">
                            <tr>
                                <th className="px-6 py-4 font-semibold w-24">STT</th>
                                <th className="px-6 py-4 font-semibold">Tài khoản Nhân viên</th>
                                <th className="px-6 py-4 font-semibold">Phòng ban</th>
                                <th className="px-6 py-4 font-semibold text-center">Số ngày ăn</th>
                                <th className="px-6 py-4 font-semibold text-right">Tổng thanh toán</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {statsArray.length > 0 ? (
                                statsArray.sort((a, b) => b.total - a.total).map((st, i) => (
                                    <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                                        <td className="px-6 py-4 text-slate-400 font-medium">{i + 1}</td>
                                        <td className="px-6 py-4 font-medium text-slate-700">
                                            <div className="flex flex-col">
                                                <span className="font-bold">{st.name}</span>
                                                <span className="text-xs text-slate-500">{st.email}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                                                {st.deptName}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                                                {st.count} bữa
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right font-bold text-slate-900 text-base">
                                            {st.total.toLocaleString()}đ
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                                        <div className="flex flex-col items-center justify-center">
                                            <Users className="w-10 h-10 text-slate-200 mb-3" />
                                            <p>Tháng này hệ thống chưa ghi nhận đăng ký nào từ nhân viên.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
