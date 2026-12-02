import { Request, Response, NextFunction } from "express";
import { prisma } from "../prisma/client";
export function permissionMiddleware(permissionName: string) {
    return async (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            return res.status(401).json({ error: "Usuário não autenticado" });
        }

        const user = (await (prisma as any).user.findFirst({
            where: { user_id: req.user.userId },
            select: {  roleId: true },
        })) as { roleId: number | null } | null;
        if (!user?.roleId) {
            return res.status(403).json({ error: "Usuário sem role" });
        }

        const role = (await (prisma as any).role.findUnique({
            where: { id: user.roleId },
            include: {
                permissions: { include: { permission: true } },
            },
        })) as {
            permissions: Array<{ permission: { name: string } }>;
        } | null;
        if (!role) {
            return res.status(403).json({ error: "Usuário sem role" });
        }
        const permissions = role.permissions.map(
            (item) => item.permission.name,
        );
        const hasPermission = permissions.includes(permissionName);
        if (!hasPermission) {
            return res.status(403).json({ error: "Sem permissão" });
        }
        next();
    };
}