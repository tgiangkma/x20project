"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { auth } from "@/auth"

export async function updateUserProfile(userId: string, name: string, departmentId: string | null) {
    const session = await auth()
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized")

    await prisma.user.update({
        where: { id: userId },
        data: {
            name: name?.trim() || null,
            departmentId: departmentId || null
        }
    })

    revalidatePath("/admin/users")
    return { success: true }
}
