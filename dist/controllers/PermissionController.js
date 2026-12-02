"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PermissionController = void 0;
const PermissionService_1 = require("../services/PermissionService");
const service = new PermissionService_1.PermissionService();
class PermissionController {
    async create(req, res) {
        const permission = await service.create(req.body);
        return res.status(201).json(permission);
    }
    async list(req, res) {
        const permissions = await service.list();
        return res.json(permissions);
    }
}
exports.PermissionController = PermissionController;
