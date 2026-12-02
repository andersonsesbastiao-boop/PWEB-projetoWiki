"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const auth_routes_1 = require("./routes/auth.routes");
const articles_routes_1 = require("./routes/articles.routes");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use("/uploads", express_1.default.static(path_1.default.join(process.cwd(), "uploads")));
app.use(auth_routes_1.authRoutes);
app.use(articles_routes_1.articlesRouter);
exports.default = app;
