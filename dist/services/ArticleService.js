"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArticleService = void 0;
const prisma_1 = require("../lib/prisma");
const article_schema_1 = require("../schemas/article.schema");
class ArticleService {
    async create(userId, data) {
        const validatedData = article_schema_1.createArticleSchema.parse(data);
        return prisma_1.prisma.article.create({
            data: {
                ...validatedData,
                creation_date: new Date(),
                update_date: new Date(),
                user_id: userId,
            },
        });
    }
    async list() {
        return prisma_1.prisma.article.findMany({
            orderBy: { creation_date: "desc" },
        });
    }
    async findById(articleId) {
        const article = await prisma_1.prisma.article.findUnique({
            where: { article_id: articleId },
            include: {
                sources: true,
                images: true,
                comments: true,
                articleCategories: {
                    include: { category: true },
                },
            },
        });
        if (!article) {
            throw new Error("Artigo nao encontrado");
        }
        return article;
    }
    async update(articleId, userId, data) {
        const validatedData = article_schema_1.updateArticleSchema.parse(data);
        await this.findByUser(articleId, userId);
        return prisma_1.prisma.article.update({
            where: { article_id: articleId },
            data: {
                ...validatedData,
                update_date: new Date(),
            },
        });
    }
    async delete(articleId, userId) {
        await this.findByUser(articleId, userId);
        await prisma_1.prisma.article.delete({
            where: { article_id: articleId },
        });
    }
    async findByUser(articleId, userId) {
        const article = await prisma_1.prisma.article.findFirst({
            where: {
                article_id: articleId,
                user_id: userId,
            },
        });
        if (!article) {
            throw new Error("Artigo nao encontrado");
        }
        return article;
    }
}
exports.ArticleService = ArticleService;
