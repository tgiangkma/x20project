"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { auth } from "@/auth"

export async function addDepartment(formData: FormData) {
    const session = await auth()
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized")

    const name = formData.get("name") as string
    if (!name?.trim()) return { error: "Tên phòng ban là bắt buộc" }

    try {
        await prisma.department.create({
            data: { name: name.trim() }
        })
        revalidatePath("/dashboard/departments")
        return { success: true }
    } catch (e) {
        return { error: "Phòng ban này đã tồn tại hoặc có lỗi xảy ra." }
    }
}

export async function deleteDepartment(id: string) {
    const session = await auth()
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized")

    await prisma.department.update({
        where: { id },
        data: { delete_status: 0 }
    })

    revalidatePath("/dashboard/departments")
    return { success: true }
}
