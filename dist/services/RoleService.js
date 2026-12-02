"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleService = void 0;
const client_1 = require("../prisma/client");
class RoleService {
    async create(data) {
        return client_1.prisma.role.create({
            data: {
                name: data.name,
                description: data.description,
            },
        });
    }
    async list() {
        return client_1.prisma.role.findMany({
            include: { permissions: { include: { permission: true } } },
        });
    }
    async addPermission(roleId, permissionId) {
        return client_1.prisma.role.update({
            where: { id: roleId },
            data: {
                permissions: {
                    create: { permission: { connect: { id: permissionId } } },
                },
            },
        });
    }
    async assignRoleToUser(userId, roleId) {
        return client_1.prisma.user.update({ where: { id: userId }, data: { roleId } });
    }
}
exports.RoleService = RoleService;
