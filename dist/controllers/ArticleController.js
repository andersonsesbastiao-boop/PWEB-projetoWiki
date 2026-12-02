"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArticleController = void 0;
const ArticleService_1 = require("../services/ArticleService");
const articleService = new ArticleService_1.ArticleService();
class ArticleController {
    async create(req, res) {
        if (!req.user) {
            return res.status(401).json({ message: "Nao autorizado" });
        }
        const article = await articleService.create(req.user.userId, req.body);
        return res.status(201).json(article);
    }
    async list(_req, res) {
        return res.json(await articleService.list());
    }
    async findById(req, res) {
        const articleId = Number(req.params.id);
        return res.json(await articleService.findById(articleId));
    }
    async update(req, res) {
        if (!req.user) {
            return res.status(401).json({ message: "Nao autorizado" });
        }
        const articleId = Number(req.params.id);
        const article = await articleService.update(articleId, req.user.userId, req.body);
        return res.json(article);
    }
    async delete(req, res) {
        if (!req.user) {
            return res.status(401).json({ message: "Nao autorizado" });
        }
        await articleService.delete(Number(req.params.id), req.user.userId);
        return res.status(204).send();
    }
}
exports.ArticleController = ArticleController;
