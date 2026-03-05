"use client";

import { signIn } from "next-auth/react"
import { useState } from "react"
import { motion } from "framer-motion"
import { LogIn, Mail, ArrowRight, ShieldAlert, BadgeCheck } from "lucide-react"
import { checkEmailAllowed } from "./actions"

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [loading, setLoading] = useState(false)
    const [sent, setSent] = useState(false)
    const [error, setError] = useState("")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")

        if (!email.trim().toLowerCase().endsWith("@gatexco20.com.vn")) {
            setError("Chỉ chấp nhận email nội bộ đuôi @gatexco20.com.vn")
            return
        }

        setLoading(true)

        // Ensure email exists in system database or is default admin
        const isAllowed = await checkEmailAllowed(email.trim().toLowerCase())
        if (!isAllowed) {
            setError("Tài khoản chưa được cấp phát. Vui lòng liên hệ bộ phận IT.")
            setLoading(false)
            return
        }

        await signIn("nodemailer", {
            email,
            redirect: false,
            callbackUrl: "/dashboard"
        })
        setSent(true)
        setLoading(false)
    }

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center p-4 bg-[#f8fafc] overflow-hidden">

            {/* Background Decorators */}
            <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-400/20 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-300/20 blur-[100px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full relative z-10"
            >
                <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-2xl p-8 sm:p-10 border border-white/40">

                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 mb-6 shadow-sm border border-indigo-100/50">
                            <LogIn className="w-8 h-8" />
                        </div>
                        <h1 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">Đăng nhập cổng</h1>
                        <p className="text-gray-500 text-sm">
                            Chỉ sử dụng email nội bộ đuôi <b className="text-indigo-600 font-medium">@gatexco20.com.vn</b>
                        </p>
                    </div>

                    {!sent ? (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {error && (
                                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-600 rounded-xl text-sm font-medium flex items-center">
                                    <ShieldAlert className="w-5 h-5 mr-2 shrink-0" />
                                    {error}
                                </div>
                            )}
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-600 transition-colors">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@gatexco20.com.vn"
                                    required
                                    className="w-full pl-11 pr-4 py-4 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium text-gray-900 placeholder-gray-400"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="group relative w-full flex items-center justify-center py-4 px-4 bg-gray-900 text-white rounded-xl shadow-md hover:shadow-lg hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 transition-all disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
                            >
                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                                <span className="relative font-bold text-[15px]">
                                    {loading ? "Đang xử lý..." : "Gửi link đăng nhập"}
                                </span>
                                {!loading && <ArrowRight className="relative w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />}
                            </button>
                        </form>
                    ) : (
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-center bg-green-50/50 border border-green-100 rounded-2xl p-6"
                        >
                            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <BadgeCheck className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Đã gửi liên kết!</h3>
                            <p className="text-sm text-gray-600">
                                Hãy kiểm tra hộp thư email <b>{email}</b> của bạn.<br />
                                <span className="text-xs text-gray-400 mt-2 block">(Trong môi trường Dev, hãy xem màn hình để lấy Magic Link)</span>
                            </p>
                        </motion.div>
                    )}

                </div>
            </motion.div>
        </div>
    )
}
