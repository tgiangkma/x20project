"use client"

import { useState, useTransition } from "react"
import { updateUserProfile } from "../actions"
import { Save, Check, UserIcon } from "lucide-react"

type Department = { id: string, name: string }
type User = { id: string, email: string | null, name: string | null, departmentId: string | null, role: string }

export function UserListClient({ users, departments }: { users: User[], departments: Department[] }) {
    const [isPending, startTransition] = useTransition()
    const [editingId, setEditingId] = useState<string | null>(null)
    const [name, setName] = useState<string>("")
    const [departmentId, setDepartmentId] = useState<string>("")
    const [successId, setSuccessId] = useState<string | null>(null)

    const handleEdit = (u: User) => {
        setEditingId(u.id)
        setName(u.name || "")
        setDepartmentId(u.departmentId || "")
        setSuccessId(null)
    }

    const handleSave = (userId: string) => {
        startTransition(async () => {
            await updateUserProfile(userId, name, departmentId)
            setEditingId(null)
            setSuccessId(userId)
            setTimeout(() => setSuccessId(null), 2000)
        })
    }

    return (
        <div className="overflow-x-auto mt-6">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-100 text-slate-500">
                    <tr>
                        <th className="px-6 py-4 font-semibold w-24">STT</th>
                        <th className="px-6 py-4 font-semibold">Tài khoản Email</th>
                        <th className="px-6 py-4 font-semibold">Tên Nhân Viên</th>
                        <th className="px-6 py-4 font-semibold">Phòng Ban</th>
                        <th className="px-6 py-4 font-semibold text-right">Lưu thông tin</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {users.length > 0 ? users.map((user, i) => (
                        <tr key={user.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="px-6 py-4 text-slate-400 font-medium">{i + 1}</td>
                            <td className="px-6 py-4 font-medium text-slate-700">
                                <span className={`inline-flex items-center ${user.role === 'ADMIN' ? 'text-rose-600' : 'text-slate-700'}`}>
                                    {user.email} {user.role === 'ADMIN' && '(Admin)'}
                                </span>
                            </td>

                            {/* Editor fields */}
                            {editingId === user.id ? (
                                <>
                                    <td className="px-6 py-4">
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full px-3 py-1.5 rounded-md border border-indigo-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-medium text-slate-700"
                                            placeholder="Nhập tên..."
                                            autoFocus
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <select
                                            value={departmentId}
                                            onChange={(e) => setDepartmentId(e.target.value)}
                                            className="w-full px-3 py-1.5 rounded-md border border-indigo-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-700"
                                        >
                                            <option value="">Chưa có phòng ban</option>
                                            {departments.map(d => (
                                                <option key={d.id} value={d.id}>{d.name}</option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            disabled={isPending}
                                            onClick={() => handleSave(user.id)}
                                            className="px-4 py-1.5 bg-indigo-600 text-white font-medium rounded-lg text-xs hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500/50 shadow-sm transition-colors inline-flex items-center disabled:opacity-50"
                                        >
                                            <Save className="w-3.5 h-3.5 mr-1.5" />
                                            Lưu lại
                                        </button>
                                        <button
                                            onClick={() => setEditingId(null)}
                                            className="ml-2 px-3 py-1.5 bg-white border border-slate-200 text-slate-600 font-medium rounded-lg text-xs hover:bg-slate-50 shadow-sm transition-colors inline-flex items-center disabled:opacity-50"
                                        >
                                            Hủy
                                        </button>
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td className="px-6 py-4 font-bold text-slate-800" onClick={() => handleEdit(user)}>
                                        {user.name || <span className="text-slate-400 font-normal italic">Chưa cấu hình</span>}
                                    </td>
                                    <td className="px-6 py-4 text-indigo-700 font-medium" onClick={() => handleEdit(user)}>
                                        {user.departmentId ? (
                                            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                                                {departments.find(d => d.id === user.departmentId)?.name || 'Lỗi DB'}
                                            </span>
                                        ) : (
                                            <span className="text-slate-400 font-normal italic">Trống</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        {successId === user.id ? (
                                            <span className="inline-flex items-center text-emerald-600 font-medium text-xs px-3 py-1.5 bg-emerald-50 rounded-lg border border-emerald-100">
                                                <Check className="w-4 h-4 mr-1" /> Đã lưu
                                            </span>
                                        ) : (
                                            <button
                                                onClick={() => handleEdit(user)}
                                                className="px-4 py-1.5 bg-white border border-slate-200 text-slate-600 font-medium rounded-lg text-xs hover:bg-slate-50 hover:text-indigo-600 shadow-sm transition-colors inline-flex items-center"
                                            >
                                                Sửa đổi
                                            </button>
                                        )}
                                    </td>
                                </>
                            )}
                        </tr>
                    )) : (
                        <tr>
                            <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                                <div className="flex flex-col items-center justify-center">
                                    <UserIcon className="w-10 h-10 text-slate-200 mb-3" />
                                    Chưa có nhân sự nào trong hệ thống.
                                </div>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}
