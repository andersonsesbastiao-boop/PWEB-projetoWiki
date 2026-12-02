import { z } from "zod";

export const articleCategorySchema = z.object({
  article_id: z.number().int(),
  category_id: z.number().int(),
});

export type ArticleCategoryType = z.infer<typeof articleCategorySchema>;

export const createArticleCategorySchema = articleCategorySchema;

export type CreateArticleCategoryInput = z.infer<
  typeof createArticleCategorySchema
>;