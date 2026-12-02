import { z } from "zod";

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