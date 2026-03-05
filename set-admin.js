const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const email = 'it@gatexco20.com.vn';
    const user = await prisma.user.findUnique({
        where: { email }
    });

    if (user) {
        await prisma.user.update({
            where: { email },
            data: { role: 'ADMIN' }
        });
        console.log(`Đã phân quyền ADMIN thành công cho ${email}`);
    } else {
        console.log(`Chưa tìm thấy user ${email} trong DB. Vui lòng đăng nhập ít nhất 1 lần.`);
    }
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
