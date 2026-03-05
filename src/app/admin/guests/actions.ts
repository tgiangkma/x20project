"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { auth } from "@/auth"

export async function addGuestMeal(formData: FormData) {
    const session = await auth()
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized")

    const departmentId = formData.get("departmentId") as string
    const dateStr = formData.get("date") as string
    const countStr = formData.get("count") as string
    const note = formData.get("note") as string

    if (!departmentId || !dateStr || !countStr) {
        return { error: "Vui lòng nhập đầy đủ thông tin" }
    }

    const count = parseInt(countStr, 10)
    if (isNaN(count) || count < 1) {
        return { error: "Số lượng phải lớn hơn 0" }
    }

    const date = new Date(dateStr)
    // truncate to midnight for consistency
    date.setHours(0, 0, 0, 0)

    try {
        await prisma.guestMealRegistration.create({
            data: {
                departmentId,
                date,
                count,
                note: note || null,
                registeredBy: session.user.id
            }
        })
        revalidatePath("/admin/guests")
        revalidatePath("/admin")
        return { success: true }
    } catch (e) {
        console.error(e)
        return { error: "Có lỗi xảy ra khi thêm suất ăn khách." }
    }
}

export async function deleteGuestMeal(id: string) {
    const session = await auth()
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized")

    try {
        await prisma.guestMealRegistration.update({
            where: { id },
            data: { delete_status: 0 }
        })
        revalidatePath("/admin/guests")
        revalidatePath("/admin")
        return { success: true }
    } catch (e) {
        return { error: "Không thể xóa." }
    }
}
