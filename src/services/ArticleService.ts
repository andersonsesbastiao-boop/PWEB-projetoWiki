import { prisma } from "../lib/prisma";
import { Prisma, User } from "@prisma/client";
import {
  createArticleSchema,
  updateArticleSchema,
} from "../schemas/article.schema";

export class ArticleService {
  async create(userId: number, data: unknown) {
    const validatedData = createArticleSchema.parse(data);

    return prisma.article.create({
      data: {
        ...validatedData,
        creation_date: new Date(),
        update_date: new Date(),
        user_id: userId,
      },
    });
  }

  async list() {
    return prisma.article.findMany({
      orderBy: { creation_date: "desc" },
    });
  }

  async findById(articleId: number) {
    const article = await prisma.article.findUnique({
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

  async update(articleId: number, userId: number, data: unknown) {
    const validatedData = updateArticleSchema.parse(data);
    await this.findByUser(articleId, userId);

    return prisma.article.update({
      where: { article_id: articleId },
      data: {
        ...validatedData,
        update_date: new Date(),
      },
    });
  }

  async delete(articleId: number, userId: number) {
    await this.findByUser(articleId, userId);

    await prisma.article.delete({
      where: { article_id: articleId },
    });
  }

  private async findByUser(articleId: number, userId: number) {
    const article = await prisma.article.findFirst({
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

