"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChefHat, ArrowRight, LayoutDashboard, Star, ShieldCheck } from 'lucide-react';

export default function Home() {
    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center p-4 bg-[#f8fafc] overflow-hidden">

            {/* Background Decorators */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/20 blur-[100px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-400/20 blur-[100px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="max-w-md w-full relative z-10"
            >
                <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-2xl overflow-hidden border border-white/40">

                    <div className="p-8 sm:p-10 text-center">

                        <motion.div
                            initial={{ rotate: -15, scale: 0.8 }}
                            animate={{ rotate: 0, scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                            className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/30 rotate-3"
                        >
                            <ChefHat className="w-10 h-10 text-white" />
                        </motion.div>

                        <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-gray-900 to-gray-600 mb-3 tracking-tight">
                            Gatexco 20
                            <span className="block text-xl sm:text-2xl font-semibold opacity-80 mt-1">Cổng Thông Tin Doanh Nghiệp</span>
                        </h1>

                        <p className="text-gray-500 mb-8 text-sm sm:text-base leading-relaxed">
                            Môi trường làm việc số đa tiện ích. Tối ưu hóa quy trình, nâng cao hiệu suất làm việc chỉ với 1 chạm.
                        </p>

                        <div className="grid grid-cols-2 gap-3 mb-8">
                            <div className="flex flex-col items-center p-3 bg-blue-50/50 rounded-xl border border-blue-100/50">
                                <LayoutDashboard className="w-5 h-5 text-blue-500 mb-1" />
                                <span className="text-xs font-medium text-gray-600">Đa tiện ích</span>
                            </div>
                            <div className="flex flex-col items-center p-3 bg-indigo-50/50 rounded-xl border border-indigo-100/50">
                                <ShieldCheck className="w-5 h-5 text-indigo-500 mb-1" />
                                <span className="text-xs font-medium text-gray-600">Bảo mật cao</span>
                            </div>
                        </div>

                        <Link href="/login" className="group relative w-full flex items-center justify-center p-1">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl opacity-90 blur-sm group-hover:opacity-100 group-hover:blur transition duration-300"></div>
                            <div className="relative w-full flex items-center justify-center py-3.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-inner text-base font-semibold text-white transition-all duration-300">
                                Trải nghiệm ngay
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </Link>

                    </div>

                    <div className="bg-slate-50/80 p-5 border-t border-slate-100/50 flex items-center justify-between">
                        <div className="flex items-center space-x-1 text-amber-500">
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                        </div>
                        <p className="text-xs font-medium text-slate-400">
                            © 2026 IT Department
                        </p>
                    </div>

                </div>
            </motion.div>
        </div>
    );
}
