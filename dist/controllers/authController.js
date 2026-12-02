"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const authService_1 = require("../services/authService");
const authService = new authService_1.AuthService();
class AuthController {
    async register(req, res) {
        const user = await authService.register(req.body);
        return res.status(201).json(user);
    }
    async login(req, res) {
        const token = await authService.login(req.body);
        return res.json(token);
    }
}
exports.AuthController = AuthController;
