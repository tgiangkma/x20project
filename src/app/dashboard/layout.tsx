import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { LogOut, LayoutDashboard, UtensilsCrossed, Settings, User, Globe, Building2 } from "lucide-react"

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth()

    if (!session?.user?.id) {
        redirect("/login")
    }

    return (
        <div className="min-h-screen bg-[#f8fafc] flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-indigo-100 flex flex-col hidden md:flex">
                <div className="h-16 flex items-center px-6 border-b border-indigo-100/50">
                    <div className="bg-indigo-600 p-2 rounded-lg mr-2">
                        <Globe className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-indigo-900">
                        Gatexco 20
                    </span>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2">
                    <a href="/dashboard" className="flex items-center px-4 py-3 bg-indigo-50 text-indigo-700 rounded-xl font-semibold shadow-sm transition-colors">
                        <UtensilsCrossed className="w-5 h-5 mr-3" />
                        Đăng ký suất ăn
                    </a>
                    <a href="#" className="flex items-center px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-700 rounded-xl font-medium transition-colors cursor-not-allowed opacity-60">
                        <LayoutDashboard className="w-5 h-5 mr-3" />
                        Bảng chấm công
                    </a>
                    {session.user.role === "ADMIN" && (
                        <a href="/dashboard/hr" className="flex items-center px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-700 rounded-xl font-medium transition-colors">
                            <User className="w-5 h-5 mr-3" />
                            Quản lý nhân sự
                        </a>
                    )}
                    {session.user.role === "ADMIN" && (
                        <a href="/dashboard/departments" className="flex items-center px-4 py-3 text-slate-500 hover:bg-slate-50 hover:text-slate-700 rounded-xl font-medium transition-colors">
                            <Building2 className="w-5 h-5 mr-3" />
                            Quản lý phòng ban
                        </a>
                    )}
                    {session.user.role === "ADMIN" && (
                        <a href="/admin" className="flex items-center px-4 py-3 text-indigo-500 hover:bg-indigo-50 rounded-xl font-medium transition-colors mt-8">
                            <Settings className="w-5 h-5 mr-3" />
                            Cấu hình hệ thống
                        </a>
                    )}
                </nav>

                <div className="p-4 border-t border-slate-100">
                    <div className="flex items-center px-4 py-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center mr-3 text-xs">
                            {session.user.email?.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex flex-col overflow-hidden">
                            <span className="text-sm font-semibold text-slate-700 truncate">{session.user.name || "Nhân viên"}</span>
                            <span className="text-xs text-slate-500 truncate">{session.user.email}</span>
                        </div>
                    </div>
                    <a href="/api/auth/signout" className="flex items-center px-4 py-2.5 text-rose-500 hover:bg-rose-50 rounded-xl font-medium transition-colors">
                        <LogOut className="w-5 h-5 mr-3" />
                        Đăng xuất
                    </a>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Mobile Header (Hidden on Desktop) */}
                <header className="md:hidden bg-white/80 backdrop-blur-xl border-b border-indigo-100/50 sticky top-0 z-50 h-16 flex items-center justify-between px-4">
                    <div className="flex items-center">
                        <div className="bg-indigo-600 p-1.5 rounded-lg mr-2">
                            <Globe className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-lg font-bold text-indigo-900">Gatexco 20</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        {session.user.role === "ADMIN" && (
                            <a href="/admin" className="p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg">
                                <Settings className="w-5 h-5" />
                            </a>
                        )}
                        <a href="/api/auth/signout" className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg">
                            <LogOut className="w-5 h-5" />
                        </a>
                    </div>
                </header>

                <div className="flex-1 overflow-auto">
                    {children}
                </div>
            </div>
        </div>
    )
}
