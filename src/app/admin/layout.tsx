import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { ShieldAlert, LayoutDashboard, Building2, Users, ArrowLeft, Utensils } from "lucide-react"
import Link from "next/link"

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth()

    if (!session?.user || session.user.role !== "ADMIN") {
        return (
            <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4 relative overflow-hidden">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-rose-400/20 blur-[100px] rounded-full pointer-events-none" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-300/20 blur-[100px] rounded-full pointer-events-none" />

                <div className="max-w-md w-full bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-2xl p-8 sm:p-10 border border-white/40 text-center relative z-10">
                    <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-rose-100">
                        <ShieldAlert className="w-10 h-10 text-rose-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Truy cập bị từ chối</h2>
                    <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                        Tài khoản của bạn (<b className="text-slate-700">{session?.user?.email}</b>) hiện tại không có quyền ADMIN để xem trang này.
                    </p>
                    <Link href="/dashboard" className="w-full flex justify-center py-3.5 px-4 rounded-xl shadow-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors">
                        <ArrowLeft className="w-5 h-5 mr-2" /> Về Dashboard NV
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#f8fafc] flex flex-col">
            <nav className="bg-white/80 backdrop-blur-xl border-b border-indigo-100/50 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 sm:h-16 gap-4 sm:gap-0">
                        <div className="flex items-center space-x-2">
                            <div className="bg-rose-500 p-2 rounded-lg shadow-sm shadow-rose-200">
                                <LayoutDashboard className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-700 to-slate-900">
                                Quản trị Bếp ăn
                            </span>
                        </div>

                        <div className="flex items-center space-x-2 sm:space-x-4 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 hide-scrollbar">
                            <Link href="/admin" className="flex items-center px-3 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors whitespace-nowrap">
                                <LayoutDashboard className="w-4 h-4 mr-2" />
                                Tổng quát
                            </Link>
                            <Link href="/admin/users" className="flex items-center px-3 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors whitespace-nowrap">
                                <Users className="w-4 h-4 mr-2" />
                                Nhân sự
                            </Link>
                            <Link href="/admin/guests" className="flex items-center px-3 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors whitespace-nowrap">
                                <Utensils className="w-4 h-4 mr-2" />
                                Báo Khách
                            </Link>
                            <div className="h-6 w-px bg-slate-200 mx-2 hidden sm:block"></div>
                            <Link href="/dashboard" className="inline-flex items-center justify-center p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors font-medium text-sm whitespace-nowrap">
                                <ArrowLeft className="w-4 h-4 mr-1.5 hidden sm:block" /> Thoát Admin
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
            {children}
        </div>
    )
}
