import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "../../src/lib/prisma";

async function main() {
    const email = process.env.ADMIN_EMAIL!;
    const password = process.env.ADMIN_PASSWORD!;

    const passwordHash = await bcrypt.hash(password, 10);

    const existingAdmin = await prisma.user.findFirst({ where: { email } });
    const lastUser = existingAdmin
        ? null
        : await prisma.user.findFirst({
            orderBy: { user_id: "desc" },
            select: { user_id: true },
        });
    const admin = existingAdmin
        ? await prisma.user.update({
            where: { user_id: existingAdmin.user_id },
            data: { password: passwordHash },
        })
        : await prisma.user.create({
            data: {
                user_id: (lastUser?.user_id ?? 0) + 1,
                name: "Anderson",
                email,
                password: passwordHash,
                registration_date: new Date(),
                status: "active",
            },
        });

    console.log(`Admin user ready: ${admin.email}`);
}

main()
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })
    .finally(() => prisma.$disconnect());