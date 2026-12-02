"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const prisma_1 = require("../lib/prisma");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jwt_1 = require("../utils/jwt");
const auth_schema_1 = require("../schemas/auth.schema");
class AuthService {
    async register(data) {
        const validatedData = auth_schema_1.registerSchema.parse(data);
        const userExists = await prisma_1.prisma.user.findUnique({
            where: { email: validatedData.email },
        });
        if (userExists) {
            throw new Error("Usuário já existe");
        }
        const hashedPassword = await bcryptjs_1.default.hash(validatedData.password, 10);
        const user = await prisma_1.prisma.user.create({
            data: { ...validatedData, password: hashedPassword },
            select: { id: true, name: true, email: true, createdAt: true },
        });
        return user;
    }
    async login(data) {
        const validatedData = auth_schema_1.loginSchema.parse(data);
        const user = await prisma_1.prisma.user.findUnique({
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
        const passwordMatch = await bcryptjs_1.default.compare(validatedData.password, user.password);
        if (!passwordMatch) {
            throw new Error("Email ou senha inválidos");
        }
        const permissions = user.role?.permissions.map((item) => item.permission.name) || [];
        const token = (0, jwt_1.generateToken)(user.id, user.roleId, permissions);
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
exports.AuthService = AuthService;
