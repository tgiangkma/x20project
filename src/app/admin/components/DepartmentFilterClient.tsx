"use client"

import { Filter } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

export function DepartmentFilterClient({
    departments,
    currentDept
}: {
    departments: { id: string, name: string }[],
    currentDept: string
}) {
    const router = useRouter()
    const searchParams = useSearchParams()

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const val = e.target.value
        const params = new URLSearchParams(searchParams.toString())
        if (val) {
            params.set("dept", val)
        } else {
            params.delete("dept")
        }
        router.push(`?${params.toString()}`)
    }

    return (
        <div className="flex items-center space-x-3 w-full sm:w-auto text-sm">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
                name="dept"
                value={currentDept}
                onChange={handleChange}
                className="border-slate-200 rounded-lg text-slate-600 px-3 py-2 w-full sm:w-auto font-medium focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
            >
                <option value="">Tất cả phòng ban</option>
                {departments.map(d => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                ))}
            </select>
        </div>
    )
}
