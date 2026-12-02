import { z } from "zod";

export const userSchema = z.object({
  user_id: z.number().int(),
  name: z.string(),
  email: z.string().email(),
  password: z.string(),
  registration_date: z.coerce.date(),
  status: z.string(),
});

export type UserType = z.infer<typeof userSchema>;

export const createUserSchema = userSchema.omit({
  user_id: true,
  registration_date: true,
});

export type CreateUserInput = z.infer<typeof createUserSchema>;

export const articleSchema = z.object({
  article_id: z.number().int(),
  title: z.string().min(1, "Título é obrigatório"),
  summary: z.string().min(1, "Resumo é obrigatório"),
  content: z.string().min(1, "Conteúdo é obrigatório"),
  creation_date: z.coerce.date(),
  update_date: z.coerce.date(),
  status: z.string(),
  user_id: z.number().int(),
});

export type ArticleType = z.infer<typeof articleSchema>;

export const createArticleSchema = articleSchema.omit({
  article_id: true,
  creation_date: true,
  update_date: true,
});

export type CreateArticleInput = z.infer<typeof createArticleSchema>;

export const updateArticleSchema = createArticleSchema.partial();

export type UpdateArticleInput = z.infer<typeof updateArticleSchema>;

export const categorySchema = z.object({
  category_id: z.number().int(),
  name: z.string().min(1, "Nome é obrigatório"),
  description: z.string().min(1, "Descrição é obrigatória"),
});

export type CategoryType = z.infer<typeof categorySchema>;

export const createCategorySchema = categorySchema.omit({
  category_id: true,
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;

export const updateCategorySchema = createCategorySchema.partial();

export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;

export const articleCategorySchema = z.object({
  article_id: z.number().int(),

  category_id: z.number().int(),
});

export type ArticleCategoryType = z.infer<typeof articleCategorySchema>;

export const sourceSchema = z.object({
  source_id: z.number().int(),

  title: z.string().min(1, "Título é obrigatório"),

  url: z.string().url("URL inválida"),

  author: z.string().min(1, "Autor é obrigatório"),

  access_date: z.coerce.date(),

  article_id: z.number().int(),
});

export type SourceType = z.infer<typeof sourceSchema>;

import { z } from "zod";

export const imageSchema = z.object({
  image_id: z.number().int(),

  file_name: z.string().min(1, "Nome do arquivo é obrigatório"),

  path: z.string().min(1, "Caminho é obrigatório"),

  caption: z.string(),

  alt_text: z.string(),

  article_id: z.number().int(),
});

export type ImageType = z.infer<typeof imageSchema>;

export const createImageSchema = imageSchema.omit({
  image_id: true,
});

export type CreateImageInput = z.infer<typeof createImageSchema>;