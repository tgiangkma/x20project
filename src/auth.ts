import NextAuth from "next-auth"
import Nodemailer from "next-auth/providers/nodemailer"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"

const customPrismaAdapter = PrismaAdapter(prisma)

export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: {
        ...customPrismaAdapter,
        deleteSession: async (sessionToken): Promise<any> => {
            try {
                return await customPrismaAdapter.deleteSession!(sessionToken)
            } catch (e: any) {
                // Ignore "Record to delete does not exist"
                if (e.code === "P2025") return
                throw e
            }
        },
        useVerificationToken: async (params) => {
            try {
                return await customPrismaAdapter.useVerificationToken!(params)
            } catch (e: any) {
                if (e.code === "P2025") return null
                throw e
            }
        }
    },
    providers: [
        Nodemailer({
            server: {
                host: process.env.EMAIL_SERVER_HOST,
                port: Number(process.env.EMAIL_SERVER_PORT),
                auth: {
                    user: process.env.EMAIL_SERVER_USER,
                    pass: process.env.EMAIL_SERVER_PASSWORD,
                },
                secure: process.env.EMAIL_SERVER_PORT === "465", // Use secure connection if port is 465
            },
            from: process.env.EMAIL_FROM,
            // Custom verification logic to restrict domain
            sendVerificationRequest: async (params) => {
                const { identifier, url, provider } = params
                const { host } = new URL(url)

                // Ensure email ends with @gatexco20.com.vn
                if (!identifier.endsWith("@gatexco20.com.vn")) {
                    throw new Error("Chỉ sử dụng email nội bộ của Gatexco20 (@gatexco20.com.vn).")
                }

                // Check if user exists in database or is default admin
                const defaultAdmins = ["it@gatexco20.com.vn", "admin@gatexco20.com.vn"]
                if (!defaultAdmins.includes(identifier.toLowerCase())) {
                    const user = await import("@/lib/prisma").then(m => m.prisma.user.findFirst({ where: { email: identifier, delete_status: 1 } }))
                    if (!user) {
                        throw new Error("Tài khoản chưa được khởi tạo. Vui lòng liên hệ IT.")
                    }
                }

                console.log("\n=========================================")
                console.log("🪄 MAGIC LINK DÀNH CHO BẠN:")
                console.log(url)
                console.log("Mở link này lên để đăng nhập nhé!")
                console.log("=========================================\n")

                try {
                    const transport = (await import("nodemailer")).createTransport(provider.server)
                    const result = await transport.sendMail({
                        to: identifier,
                        from: provider.from,
                        subject: `Đăng nhập Cổng thông tin Suất ăn Gatexco 20`,
                        text: `Nhấp vào link sau để đăng nhập: ${url}`,
                        html: `
              <div style="font-family: sans-serif; p-4 text-center">
                <h2>Đăng nhập Cổng thông tin Suất ăn</h2>
                <p>Xin chào ${identifier},</p>
                <p>Bạn đã yêu cầu đăng nhập. Vui lòng nhấp vào nút dưới đây để truy cập cổng thông tin.</p>
                <a href="${url}" style="background-color: #2563eb; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; display: inline-block; margin-top: 16px;">Đăng nhập ngay</a>
                <p style="margin-top: 32px; font-size: 12px; color: #666;">Nếu bạn không yêu cầu đăng nhập, vui lòng bỏ qua email này.</p>
              </div>
            `,
                    })
                    if (result.rejected && result.rejected.length > 0) {
                        console.log("❌ Không đủ quyền gửi mail thực tế, dùng Magic Link bên trên.")
                    }
                    console.log("✅ Đã gửi email thành công tới:", identifier)
                } catch (e) {
                    console.log("❌ Lỗi gửi email (Kiểm tra lại tài khoản cấu hình SMTP):", e)
                }
            }
        }),
    ],
    pages: {
        signIn: "/login",
    },
    callbacks: {
        async session({ session, user }) {
            session.user.id = user.id;

            // Auto-grant ADMIN role for IT email
            const adminEmails = ["it@gatexco20.com.vn", "admin@gatexco20.com.vn"];
            let role = (user as any).role || "USER";

            if (session.user.email && adminEmails.includes(session.user.email) && role !== "ADMIN") {
                await prisma.user.update({
                    where: { id: user.id },
                    data: { role: "ADMIN" }
                });
                role = "ADMIN";
            }

            // Inject user role 
            session.user.role = role;
            return session;
        }
    }
})
