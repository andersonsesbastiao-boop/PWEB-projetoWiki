import { z } from "zod";

export const CommentSchema = z.object({
  comment_id: z.number().int(),

  text: z.string().min(1, "O comentário é obrigatório"),

  publication_date: z.string().min(1, "A data de publicação é obrigatória"),

  user_id: z.number().int(),

  article_id: z.number().int(),
});

export type CommentType = z.infer<typeof CommentSchema>;

export const CreateCommentSchema = CommentSchema;

export type CreateCommentInput = z.infer<typeof CreateCommentSchema>;

export const UpdateCommentSchema = CommentSchema.omit({
  comment_id: true,
}).partial();

export type UpdateCommentInput = z.infer<typeof UpdateCommentSchema>;