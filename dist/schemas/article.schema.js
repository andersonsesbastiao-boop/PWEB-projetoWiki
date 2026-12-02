"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateArticleSchema = exports.createArticleSchema = void 0;
const zod_1 = require("zod");
exports.createArticleSchema = zod_1.z.object({
    article_id: zod_1.z.number().int().positive(),
    title: zod_1.z.string().min(3, "O titulo deve ter no minimo 3 caracteres"),
    summary: zod_1.z.string().min(10, "O resumo deve ter no minimo 10 caracteres"),
    content: zod_1.z.string().min(10, "O conteudo deve ter no minimo 10 caracteres"),
    status: zod_1.z.string().default("rascunho"),
});
exports.updateArticleSchema = zod_1.z.object({
    title: zod_1.z.string().min(3).optional(),
    summary: zod_1.z.string().min(10).optional(),
    content: zod_1.z.string().min(10).optional(),
    status: zod_1.z.string().optional(),
});
