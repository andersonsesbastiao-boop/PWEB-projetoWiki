import { Request, Response } from "express";
import { ArticleService } from "../services/ArticleService";
import { z } from "zod";
import { UserSchema as userSchema } from "../schemas/UserSchema";

const articleService = new ArticleService();

export class ArticleController {
  async create(req: Request, res: Response) {
    if (!req.user) {
      return res.status(401).json({ message: "Nao autorizado" });
    }

    const article = await articleService.create(req.user.userId, req.body);
    return res.status(201).json(article);
  }

  async list(_req: Request, res: Response) {
    return res.json(await articleService.list());
  }

  async findById(req: Request, res: Response) {
    const articleId = Number(req.params.id);
    return res.json(await articleService.findById(articleId));
  }

  async update(req: Request, res: Response) {
    if (!req.user) {
      return res.status(401).json({ message: "Nao autorizado" });
    }

    const articleId = Number(req.params.id);
    const article = await articleService.update(articleId, req.user.userId, req.body);
    return res.json(article);
  }

  async delete(req: Request, res: Response) {
    if (!req.user) {
      return res.status(401).json({ message: "Nao autorizado" });
    }

    await articleService.delete(Number(req.params.id), req.user.userId);
    return res.status(204).send();
  }
}

import { Prisma } from "@prisma/client";

export type UserWithRelations = Prisma.UserGetPayload<{
  include: {
    professors: true;
    students: true;
    articles: true;
    versions: true;
    comments: true;
  };
}>;

export const createUserSchema = userSchema.omit({
  user_id: true,
  registration_date: true,
});

export type CreateUserInput = z.infer<typeof createUserSchema>;

export type User = z.infer<typeof userSchema>;


import type { Article as PrismaArticle } from "@prisma/client";

export type ArticleType = PrismaArticle;

export const createArticleSchema = articleSchema.omit({
  article_id: true,
  creation_date: true,
  update_date: true,
});

export type CreateArticleInput = z.infer<typeof createArticleSchema>;

import {
  articleSchema,
  updateArticleSchema,
} from "../schemas/article.schema";

import { categorySchema } from "../schemas/category.schema";
import { articleCategorySchema } from "../schemas/articleCategory.schema";
import { sourceSchema } from "../schemas/source.schema";

import type { Category as PrismaCategory } from "@prisma/client";

export type CategoryType = PrismaCategory;

export const createCategorySchema = categorySchema.omit({
  category_id: true,
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;

import type { ArticleCategory as PrismaArticleCategory } from "@prisma/client";

export type ArticleCategoryType = PrismaArticleCategory;

export const createArticleCategorySchema = articleCategorySchema;

export type CreateArticleCategoryInput = z.infer<
  typeof createArticleCategorySchema
>;

import type { Source as PrismaSource } from "@prisma/client";

export type SourceType = PrismaSource;

export const createSourceSchema = sourceSchema.omit({
  source_id: true,
  access_date: true,
});

export type CreateSourceInput = z.infer<typeof createSourceSchema>;

export const updateSourceSchema = createSourceSchema.partial();

export type UpdateSourceInput = z.infer<typeof updateSourceSchema>;

import type { Image as PrismaImage } from "@prisma/client";
import { CreateImageSchema } from "../schemas/ImageSchema";

export type ImageType = PrismaImage;

export const updateImageSchema = CreateImageSchema.partial();

export type UpdateImageInput = z.infer<typeof updateImageSchema>;

import { ImageSchema } from "../schemas/ImageSchema";
import { VersionSchema } from "../schemas/VersionSchema";

import type { Version as PrismaVersion } from "@prisma/client";

export type VersionType = PrismaVersion;

export const CreateVersionSchema = VersionSchema.omit({
  version_id: true,
  modification_date: true,
});

export type CreateVersionInput = z.infer<typeof CreateVersionSchema>;

import type { Comment as PrismaComment } from "@prisma/client";
import { CommentSchema } from "../schemas/CommentSchema";

export type CommentType = PrismaComment;

export const CreateCommentSchema = CommentSchema;

export type CreateCommentInput = z.infer<typeof CreateCommentSchema>;

import {
  UpdateCommentSchema,
} from "../schemas/CommentSchema";
import { StudentSchema } from "../schemas/StudentSchema";

import type { Student as PrismaStudent } from "@prisma/client";

export type StudentType = PrismaStudent;

export const UpdateStudentSchema = StudentSchema.omit({
  student_id: true,
}).partial();

export type UpdateStudentInput = z.infer<typeof UpdateStudentSchema>;

import type { Teacher as PrismaTeacher } from "@prisma/client";
import { TeacherSchema } from "../schemas/TeacherSchema";

export type TeacherType = PrismaTeacher;

export const UpdateTeacherSchema = TeacherSchema.omit({
  teacher_id: true,
}).partial();

export type UpdateTeacherInput = z.infer<typeof UpdateTeacherSchema>;

import {
  CreateTeacherSchema,
} from "../schemas/TeacherSchema";

