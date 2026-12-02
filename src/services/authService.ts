import { prisma } from "../lib/prisma";

import bcrypt from "bcryptjs";
import { generateToken } from "../utils/jwt";
import { registerSchema, loginSchema } from "../schemas/auth.schema";
import { ILogin, IRegister } from "@/model/Auth";

export class AuthService {
    async register(data: IRegister) {
        const validatedData = registerSchema.parse(data);

        const userExists = await prisma.user.findUnique({
            where: { email: validatedData.email },
        });

        if (userExists) {
            throw new Error("Usuário já existe");
        }

        const hashedPassword = await bcrypt.hash(validatedData.password, 10);

        const user = await prisma.user.create({
            data: { ...validatedData, password: hashedPassword },
            select: { id: true, name: true, email: true, createdAt: true },
        });

        return user;
    }

    async login(data: ILogin) {
        const validatedData = loginSchema.parse(data);

        const user = await prisma.user.findUnique({
            where: { email: validatedData.email },
            include: {
                role: {
                    include: {
                        permissions: {
                            include: {
                                permission: true,
                            },
                        },
                    },
                },
            },
        });

        if (!user) {
            throw new Error("Email ou senha inválidos");
        }

        const passwordMatch = await bcrypt.compare(
            validatedData.password,
            user.password,
        );

        if (!passwordMatch) {
            throw new Error("Email ou senha inválidos");
        }

        const permissions =
            user.role?.permissions.map((item) => item.permission.name) || [];

        const token = generateToken(user.id, user.roleId, permissions);
        return {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role?.name,
                permissions,
            },
            token,
        };
    }
}
