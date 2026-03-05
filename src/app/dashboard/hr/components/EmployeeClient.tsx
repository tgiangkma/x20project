"use client"

import { useTransition, useState } from "react"
import { addEmployee, deleteEmployee, updateEmployee } from "../actions"
import { Trash2, UserPlus, Phone, Briefcase, Calendar, FileText, Activity, Pencil } from "lucide-react"

function formatDateString(dateStr: string | null | undefined) {
    if (!dateStr) return ""
    const d = new Date(dateStr)
    return d.toISOString().split("T")[0]
}

export function EmployeeClient({
    users,
    departments
}: {
    users: any[],
    departments: any[]
}) {
    const [isPending, startTransition] = useTransition()
    const [showForm, setShowForm] = useState(false)
    const [editingUser, setEditingUser] = useState<any>(null)

    return (
        <div className="space-y-6">
            {!showForm ? (
                <button
                    onClick={() => {
                        setEditingUser(null)
                        setShowForm(true)
                    }}
                    className="inline-flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition-colors"
                >
                    <UserPlus className="w-5 h-5 mr-2" />
                    Thêm nhân sự mới
                </button>
            ) : (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
                        <h3 className="text-lg font-bold text-slate-800 flex items-center">
                            {editingUser ? <Pencil className="w-5 h-5 mr-2 text-indigo-500" /> : <UserPlus className="w-5 h-5 mr-2 text-indigo-500" />}
                            {editingUser ? "Cập nhật hồ sơ nhân sự" : "Tạo hồ sơ nhân sự mới"}
                        </h3>
                        <button
                            onClick={() => setShowForm(false)}
                            className="text-sm font-medium text-slate-500 hover:text-slate-700"
                        >
                            Đóng
                        </button>
                    </div>

                    <form action={async (formData) => {
                        startTransition(async () => {
                            if (editingUser) {
                                const res = await updateEmployee(editingUser.id, formData)
                                if (res?.error) alert(res.error)
                                else {
                                    alert("Đã cập nhật thành công!")
                                    setShowForm(false)
                                    setEditingUser(null)
                                }
                            } else {
                                const res = await addEmployee(formData)
                                if (res?.error) alert(res.error)
                                else {
                                    alert("Đã thêm thành công!")
                                    setShowForm(false)
                                }
                            }
                        })
                    }} className="space-y-6">
                        {/* Core Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 mb-1">Email nội bộ (*)</label>
                                <input required type="email" name="email" defaultValue={editingUser?.email || ""} placeholder="example@gatexco20.com.vn" className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500 bg-slate-50/50" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 mb-1">Họ và tên</label>
                                <input type="text" name="name" defaultValue={editingUser?.name || ""} className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500 bg-slate-50/50" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 mb-1">Quyền hệ thống</label>
                                <select name="role" defaultValue={editingUser?.role || "USER"} className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500 bg-slate-50/50">
                                    <option value="USER">Nhân viên (USER)</option>
                                    <option value="ADMIN">Quản trị viên (ADMIN)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 mb-1">Phòng ban</label>
                                <select name="departmentId" defaultValue={editingUser?.departmentId || ""} className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-500 bg-slate-50/50">
                                    <option value="">-- Chưa xếp phòng --</option>
                                    {departments.map(d => (
                                        <option key={d.id} value={d.id}>{d.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* HR Details */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-100 pt-6">
                            <div>
                                <label className="flex items-center text-xs font-semibold text-slate-500 mb-1"><Briefcase className="w-3.5 h-3.5 mr-1" /> Chức danh</label>
                                <input type="text" name="jobTitle" defaultValue={editingUser?.jobTitle || ""} className="w-full px-3 py-2 rounded-lg border text-sm" />
                            </div>
                            <div>
                                <label className="flex items-center text-xs font-semibold text-slate-500 mb-1"><Calendar className="w-3.5 h-3.5 mr-1" /> Ngày sinh</label>
                                <input type="date" name="dob" defaultValue={formatDateString(editingUser?.dob)} className="w-full px-3 py-2 rounded-lg border text-sm" />
                            </div>
                            <div>
                                <label className="flex items-center text-xs font-semibold text-slate-500 mb-1"><Phone className="w-3.5 h-3.5 mr-1" /> Số điện thoại</label>
                                <input type="tel" name="phone" defaultValue={editingUser?.phone || ""} className="w-full px-3 py-2 rounded-lg border text-sm" />
                            </div>

                            <div>
                                <label className="flex items-center text-xs font-semibold text-slate-500 mb-1"><Activity className="w-3.5 h-3.5 mr-1" /> LH Khẩn cấp (Tên)</label>
                                <input type="text" name="emergencyContactName" defaultValue={editingUser?.emergencyContactName || ""} className="w-full px-3 py-2 rounded-lg border text-sm" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 mb-1">LH Khẩn cấp (SĐT)</label>
                                <input type="tel" name="emergencyContactPhone" defaultValue={editingUser?.emergencyContactPhone || ""} className="w-full px-3 py-2 rounded-lg border text-sm" />
                            </div>
                            <div>
                                <label className="flex items-center text-xs font-semibold text-slate-500 mb-1"><Calendar className="w-3.5 h-3.5 mr-1" /> Bắt đầu công tác</label>
                                <input type="date" name="startDate" defaultValue={formatDateString(editingUser?.startDate)} className="w-full px-3 py-2 rounded-lg border text-sm" />
                            </div>

                            <div>
                                <label className="flex items-center text-xs font-semibold text-slate-500 mb-1"><FileText className="w-3.5 h-3.5 mr-1" /> HĐLĐ số</label>
                                <input type="text" name="contractNumber" defaultValue={editingUser?.contractNumber || ""} className="w-full px-3 py-2 rounded-lg border text-sm" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 mb-1">Ngày ký HĐLĐ</label>
                                <input type="date" name="contractDate" defaultValue={formatDateString(editingUser?.contractDate)} className="w-full px-3 py-2 rounded-lg border text-sm" />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 mb-1">Số Sổ BHXH</label>
                                <input type="text" name="socialInsuranceNumber" defaultValue={editingUser?.socialInsuranceNumber || ""} className="w-full px-3 py-2 rounded-lg border text-sm" />
                            </div>
                        </div>

                        <div className="flex justify-end pt-4">
                            <button disabled={isPending} type="submit" className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold rounded-lg shadow-sm transition-colors">
                                {isPending ? "Đang xử lý..." : "Lưu hồ sơ"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* List */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-slate-50 border-b border-slate-100 text-slate-500">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Tài khoản</th>
                                <th className="px-6 py-4 font-semibold">Vai trò</th>
                                <th className="px-6 py-4 font-semibold">Phòng ban/Chức danh</th>
                                <th className="px-6 py-4 font-semibold">Thông tin thêm</th>
                                <th className="px-6 py-4 font-semibold text-right">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {users.map((u) => (
                                <tr key={u.id} className="hover:bg-slate-50/80">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-slate-800">{u.name || "Chưa cập nhật"}</div>
                                        <div className="text-slate-500 text-xs mt-0.5">{u.email}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-semibold border ${u.role === 'ADMIN' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                                            {u.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-slate-700">{u.department?.name || "Chưa phân phòng"}</div>
                                        <div className="text-xs text-slate-500 mt-0.5">{u.jobTitle || "-"}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-xs text-slate-500">
                                            SĐT: <span className="font-medium text-slate-700">{u.phone || "-"}</span>
                                        </div>
                                        <div className="text-xs text-slate-500 mt-0.5">
                                            BHXH: <span className="font-medium text-slate-700">{u.socialInsuranceNumber || "-"}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-1">
                                            <button
                                                disabled={isPending}
                                                className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors border border-transparent hover:border-indigo-100 disabled:opacity-50"
                                                onClick={() => {
                                                    setEditingUser(u)
                                                    setShowForm(true)
                                                    // Scroll to top to see the form
                                                    window.scrollTo({ top: 0, behavior: 'smooth' })
                                                }}
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button
                                                disabled={isPending}
                                                className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-transparent hover:border-rose-100 disabled:opacity-50"
                                                onClick={() => {
                                                    if (confirm("Chắc chắn xóa hồ sơ nhân sự này?")) {
                                                        startTransition(async () => {
                                                            const res = await deleteEmployee(u.id)
                                                            if (res?.error) alert(res.error)
                                                        })
                                                    }
                                                }}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
