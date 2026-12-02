"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma_1 = require("../../src/lib/prisma");
async function main() {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;
    const passwordHash = await bcryptjs_1.default.hash(password, 10);
    const admin = await prisma_1.prisma.user.upsert({
        where: { email },
        update: { password: passwordHash },
        create: { name: "Admin", email, password: passwordHash },
    });
    console.log(`Admin user ready: ${admin.email}`);
}
main()
    .catch((error) => {
    console.error(error);
    process.exit(1);
})
    .finally(() => prisma_1.prisma.$disconnect());
