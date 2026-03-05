"use client"

import { useState, useTransition } from "react"
import { toggleMealRegistration } from "@/app/actions"
import { motion, AnimatePresence } from "framer-motion"
import { Clock, CheckCircle2, Lock, AlertCircle, Utensils } from "lucide-react"

interface Props {
    isRegistered: boolean
    isAfter10AM: boolean
    today: string
    userName?: string
}

export function DashboardClient({ isRegistered: initialStatus, isAfter10AM, today, userName }: Props) {
    const [isPending, startTransition] = useTransition()
    const [isRegistered, setIsRegistered] = useState(initialStatus)
    const [error, setError] = useState<string | null>(null)

    const handleToggle = () => {
        setError(null)
        startTransition(async () => {
            try {
                const result = await toggleMealRegistration()
                if (result.error) {
                    setError(result.error)
                } else {
                    setIsRegistered(result.status === "registered")
                }
            } catch (err: any) {
                setError(err.message || "Có lỗi xảy ra.")
            }
        })
    }

    return (
        <div className="relative bg-white rounded-3xl shadow-xl shadow-indigo-100/40 border border-slate-100 p-8 overflow-hidden z-10 transition-all">
            {/* Background patterns */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-50 to-indigo-100/50 rounded-full blur-3xl -mr-10 -mt-20 -z-10"></div>

            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">

                {/* Info Column */}
                <div className="flex-1 space-y-4">
                    <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-indigo-50 text-indigo-600 border border-indigo-100">
                        <Clock className="w-4 h-4 mr-1.5" />
                        Hôm nay, {new Date(today).toLocaleDateString('vi-VN')}
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
                        Bạn đã chọn suất ăn trưa<br />chưa, {userName}?
                    </h2>

                    <div className="flex items-center space-x-3 text-slate-500 font-medium">
                        <span>Trạng thái:</span>
                        <AnimatePresence mode="wait">
                            {isRegistered ? (
                                <motion.span
                                    key="registered"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    className="inline-flex items-center px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-sm"
                                >
                                    <CheckCircle2 className="w-4 h-4 mr-1.5" />
                                    Đã báo bếp (15.000đ)
                                </motion.span>
                            ) : (
                                <motion.span
                                    key="unregistered"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    className="inline-flex items-center px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-sm"
                                >
                                    <AlertCircle className="w-4 h-4 mr-1.5" />
                                    Chưa báo bếp
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Action Column */}
                <div className="flex flex-col items-start lg:items-end w-full lg:w-auto">
                    {isAfter10AM ? (
                        <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center shadow-sm w-full lg:w-auto mt-2">
                            <Lock className="w-6 h-6 text-rose-500 mr-3 flex-shrink-0" />
                            <div>
                                <p className="text-sm font-bold text-rose-700">Hệ thống đã khóa</p>
                                <p className="text-xs text-rose-600/80 mt-0.5">Không thể chỉnh sửa đăng ký sau 10:00 sáng</p>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center w-full lg:w-auto">
                            <button
                                onClick={handleToggle}
                                disabled={isPending}
                                className={`group relative overflow-hidden w-full sm:w-64 h-16 rounded-2xl font-bold text-lg text-white shadow-lg transition-all focus:outline-none focus:ring-4 disabled:opacity-70 disabled:cursor-not-allowed ${isRegistered
                                        ? "bg-slate-800 hover:bg-slate-900 focus:ring-slate-200 shadow-slate-200"
                                        : "bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-200 shadow-indigo-200/50"
                                    }`}
                            >
                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                                <span className="relative flex items-center justify-center">
                                    {isPending ? (
                                        <span className="animate-pulse">Đang xử lý...</span>
                                    ) : isRegistered ? (
                                        <>Hủy đăng ký suất ăn</>
                                    ) : (
                                        <>
                                            <Utensils className="w-5 h-5 mr-2" />
                                            Đăng ký ngay
                                        </>
                                    )}
                                </span>
                            </button>
                            <p className="text-xs font-medium text-slate-400 mt-4 px-2 text-center flex items-center">
                                <Clock className="w-3.5 h-3.5 mr-1" />
                                Vui lòng chốt trước 10:00 sáng mỗi ngày
                            </p>
                        </div>
                    )}
                </div>

            </div>

            <AnimatePresence>
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mt-6 p-4 bg-rose-50 text-rose-600 rounded-xl text-sm border border-rose-100 flex items-start font-medium shadow-sm"
                    >
                        <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                        <p>{error}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
