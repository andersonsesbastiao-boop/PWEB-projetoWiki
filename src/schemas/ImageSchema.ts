import { z } from "zod";

export const ImageSchema = z.object({
  image_id: z.number().int(),

  file_name: z.string().min(1, "Nome do arquivo é obrigatório"),

  path: z.string().min(1, "Caminho é obrigatório"),

  caption: z.string(),

  alt_text: z.string(),

  article_id: z.number().int(),
});

export type ImageType = z.infer<typeof ImageSchema>;

export const CreateImageSchema = ImageSchema.omit({
  image_id: true,
});

export type CreateImageInput = z.infer<typeof CreateImageSchema>;

export const UpdateImageSchema = CreateImageSchema.partial();

export type UpdateImageInput = z.infer<typeof UpdateImageSchema>;