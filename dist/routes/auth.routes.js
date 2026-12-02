"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRoutes = void 0;
const authController_1 = require("../controllers/authController");
const express_1 = require("express");
const router = (0, express_1.Router)();
exports.authRoutes = router;
const controller = new authController_1.AuthController();
router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/", (req, res) => {
    return res.status(200).json({ message: "API rodando no render..." });
});
