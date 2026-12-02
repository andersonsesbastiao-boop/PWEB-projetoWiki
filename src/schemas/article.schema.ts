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

import { z } from "zod";

export const VersionSchema = z.object({
  version_id: z.number().int(),

  version_number: z.number().int(),

  previous_content: z.string(),

  modification_date: z.coerce.date(),

  justification: z.string(),

  article_id: z.number().int(),

  user_id: z.number().int(),
});

export type VersionType = z.infer<typeof VersionSchema>;

import { z } from "zod";

export const CommentSchema = z.object({
  comment_id: z.number().int(),

  text: z.string().min(1, "O comentário é obrigatório"),

  publication_date: z.string().min(1, "A data de publicação é obrigatória"),

  user_id: z.number().int(),

  article_id: z.number().int(),
});

export type CommentType = z.infer<typeof CommentSchema>;

import { z } from "zod";

export const StudentSchema = z.object({
  student_id: z.number().int(),

  user_id: z.number().int(),

  enrollment: z.number().int(),

  course: z.string().min(1, "Curso é obrigatório"),

  semester: z.number().int().min(1, "Semestre inválido"),
});

export type StudentType = z.infer<typeof StudentSchema>;

import { z } from "zod";

export const TeacherSchema = z.object({
  teacher_id: z.number().int(),

  user_id: z.number().int(),

  education: z.string().min(1, "Formação acadêmica é obrigatória"),

  specialization: z.string().min(1, "Especialização é obrigatória"),

  department: z.string().min(1, "Departamento é obrigatório"),
});

export type TeacherType = z.infer<typeof TeacherSchema>;

export const CreateTeacherSchema = TeacherSchema;

export type CreateTeacherInput = z.infer<typeof CreateTeacherSchema>;

export const UpdateTeacherSchema = CreateTeacherSchema.omit({
  teacher_id: true,
}).partial();

export type UpdateTeacherInput = z.infer<typeof UpdateTeacherSchema>;
