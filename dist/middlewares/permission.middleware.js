"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.permissionMiddleware = permissionMiddleware;
const client_1 = require("../prisma/client");
function permissionMiddleware(permissionName) {
    return async (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ error: "Usuário não autenticado" });
        }
        const user = (await client_1.prisma.user.findFirst({
            where: { user_id: req.user.userId },
            select: { roleId: true },
        }));
        if (!user?.roleId) {
            return res.status(403).json({ error: "Usuário sem role" });
        }
        const role = (await client_1.prisma.role.findUnique({
            where: { id: user.roleId },
            include: {
                permissions: { include: { permission: true } },
            },
        }));
        if (!role) {
            return res.status(403).json({ error: "Usuário sem role" });
        }
        const permissions = role.permissions.map((item) => item.permission.name);
        const hasPermission = permissions.includes(permissionName);
        if (!hasPermission) {
            return res.status(403).json({ error: "Sem permissão" });
        }
        next();
    };
}
