"use client"

import * as XLSX from "xlsx"

interface DataRow {
    email: string
    name: string
    deptName: string
    count: number
    total: number
}

export function AdminExportClient({ data, month }: { data: DataRow[], month: string }) {
    const handleExport = () => {
        const formattedData = data.map((st, i) => ({
            "STT": i + 1,
            "Họ tên": st.name,
            "Phòng ban": st.deptName,
            "Tài khoản (Email)": st.email,
            "Tổng số bữa": st.count,
            "Tổng tiền (VNĐ)": st.total
        }))

        const worksheet = XLSX.utils.json_to_sheet(formattedData)
        const workbook = XLSX.utils.book_new()
        XLSX.utils.book_append_sheet(workbook, worksheet, "Báo Cáo Suất Ăn")

        // Auto fit columns
        const maxWidths = [5, 25, 25, 30, 15, 20]
        worksheet["!cols"] = maxWidths.map(w => ({ wch: w }))

        const dateStr = new Date(month).toISOString().slice(0, 7) // 2026-03
        XLSX.writeFile(workbook, `BaoCao_TienAn_${dateStr}.xlsx`)
    }

    return (
        <button
            onClick={handleExport}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg shadow-sm transition-colors text-sm"
        >
            📥 Xuất Excel
        </button>
    )
}
