"use server"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { startOfDay } from "date-fns"

export async function toggleMealRegistration() {
    const session = await auth()

    if (!session?.user?.id) {
        throw new Error("Chưa đăng nhập")
    }

    const now = new Date()
    const today = startOfDay(now)

    // Kiểm tra thời gian sau 10:00 AM
    const currentHour = now.getHours()
    if (currentHour >= 10) {
        return { error: "Đã quá 10h sáng. Không thể đăng ký hay hủy suất ăn hôm nay.", status: null }
    }

    const userId = session.user.id

    const existing = await prisma.mealRegistration.findUnique({
        where: {
            userId_date: {
                userId,
                date: today
            }
        }
    })

    if (existing) {
        if (existing.delete_status === 1) {
            // Unregister
            await prisma.mealRegistration.update({
                where: { id: existing.id },
                data: { delete_status: 0 }
            })
            revalidatePath("/dashboard")
            return { status: "unregistered", error: null }
        } else {
            // Re-register
            await prisma.mealRegistration.update({
                where: { id: existing.id },
                data: { delete_status: 1, registeredAt: now }
            })
            revalidatePath("/dashboard")
            return { status: "registered", error: null }
        }
    } else {
        // Register
        await prisma.mealRegistration.create({
            data: {
                userId,
                date: today,
                registeredAt: now,
                delete_status: 1
            }
        })
        revalidatePath("/dashboard")
        return { status: "registered", error: null }
    }
}
