"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleController = void 0;
const RoleService_1 = require("../services/RoleService");
const service = new RoleService_1.RoleService();
class RoleController {
    async create(req, res) {
        const role = await service.create(req.body);
        return res.status(201).json(role);
    }
    async list(req, res) {
        const roles = await service.list();
        return res.json(roles);
    }
    async addPermission(req, res) {
        const roleId = Number(req.params.roleId);
        const permissionId = Number(req.body.permissionId);
        const result = await service.addPermission(roleId, permissionId);
        return res.json(result);
    }
    async assignRole(req, res) {
        const userId = Number(req.params.userId);
        const roleId = Number(req.body.roleId);
        const result = await service.assignRoleToUser(userId, roleId);
        return res.json(result);
    }
}
exports.RoleController = RoleController;
