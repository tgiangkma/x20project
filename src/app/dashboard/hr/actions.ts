"use server"

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { auth } from "@/auth"

export async function addEmployee(formData: FormData) {
    const session = await auth()
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized")

    const email = formData.get("email") as string
    const name = formData.get("name") as string
    const departmentId = formData.get("departmentId") as string
    const role = formData.get("role") as string

    const dob = formData.get("dob") as string
    const phone = formData.get("phone") as string
    const emergencyContactName = formData.get("emergencyContactName") as string
    const emergencyContactPhone = formData.get("emergencyContactPhone") as string
    const startDate = formData.get("startDate") as string
    const jobTitle = formData.get("jobTitle") as string
    const contractNumber = formData.get("contractNumber") as string
    const contractDate = formData.get("contractDate") as string
    const socialInsuranceNumber = formData.get("socialInsuranceNumber") as string

    if (!email || !email.trim().toLowerCase().endsWith("@gatexco20.com.vn")) {
        return { error: "Email không hợp lệ (Bắt buộc đuôi @gatexco20.com.vn)" }
    }

    try {
        await prisma.user.create({
            data: {
                email: email.trim().toLowerCase(),
                name: name || null,
                departmentId: departmentId || null,
                role: role || "USER",
                dob: dob ? new Date(dob) : null,
                phone: phone || null,
                emergencyContactName: emergencyContactName || null,
                emergencyContactPhone: emergencyContactPhone || null,
                startDate: startDate ? new Date(startDate) : null,
                jobTitle: jobTitle || null,
                contractNumber: contractNumber || null,
                contractDate: contractDate ? new Date(contractDate) : null,
                socialInsuranceNumber: socialInsuranceNumber || null,
            }
        })
        revalidatePath("/dashboard/hr")
        return { success: true }
    } catch (e) {
        console.error(e)
        return { error: "Không thể thêm nhân sự. Email có thể đã tồn tại." }
    }
}

export async function deleteEmployee(id: string) {
    const session = await auth()
    if (session?.user?.id === id) return { error: "Không được xóa chính mình." }
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized")

    try {
        await prisma.user.update({ where: { id }, data: { delete_status: 0 } })
        revalidatePath("/dashboard/hr")
        return { success: true }
    } catch (e) {
        return { error: "Không thể xóa hồ sơ nhân sự này." }
    }
}

export async function updateEmployee(id: string, formData: FormData) {
    const session = await auth()
    if (session?.user?.role !== "ADMIN") throw new Error("Unauthorized")

    const email = formData.get("email") as string
    const name = formData.get("name") as string
    const departmentId = formData.get("departmentId") as string
    const role = formData.get("role") as string

    const dob = formData.get("dob") as string
    const phone = formData.get("phone") as string
    const emergencyContactName = formData.get("emergencyContactName") as string
    const emergencyContactPhone = formData.get("emergencyContactPhone") as string
    const startDate = formData.get("startDate") as string
    const jobTitle = formData.get("jobTitle") as string
    const contractNumber = formData.get("contractNumber") as string
    const contractDate = formData.get("contractDate") as string
    const socialInsuranceNumber = formData.get("socialInsuranceNumber") as string

    if (!email || !email.trim().toLowerCase().endsWith("@gatexco20.com.vn")) {
        return { error: "Email không hợp lệ (Bắt buộc đuôi @gatexco20.com.vn)" }
    }

    try {
        await prisma.user.update({
            where: { id },
            data: {
                email: email.trim().toLowerCase(),
                name: name || null,
                departmentId: departmentId || null,
                role: role || "USER",
                dob: dob ? new Date(dob) : null,
                phone: phone || null,
                emergencyContactName: emergencyContactName || null,
                emergencyContactPhone: emergencyContactPhone || null,
                startDate: startDate ? new Date(startDate) : null,
                jobTitle: jobTitle || null,
                contractNumber: contractNumber || null,
                contractDate: contractDate ? new Date(contractDate) : null,
                socialInsuranceNumber: socialInsuranceNumber || null,
            }
        })
        revalidatePath("/dashboard/hr")
        return { success: true }
    } catch (e) {
        console.error(e)
        return { error: "Không thể cập nhật nhân sự." }
    }
}
