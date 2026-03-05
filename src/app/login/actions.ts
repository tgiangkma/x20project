"use server"

import { prisma } from "@/lib/prisma"

export async function checkEmailAllowed(email: string) {
    const defaultAdmins = ["it@gatexco20.com.vn", "admin@gatexco20.com.vn"]
    if (defaultAdmins.includes(email.toLowerCase())) {
        return true
    }

    const user = await prisma.user.findFirst({
        where: { email, delete_status: 1 }
    })

    return !!user
}
