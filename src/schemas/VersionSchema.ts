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

export const CreateVersionSchema = VersionSchema.omit({
  version_id: true,
  modification_date: true,
});

export type CreateVersionInput = z.infer<typeof CreateVersionSchema>;

export const UpdateVersionSchema = CreateVersionSchema.partial();

export type UpdateVersionInput = z.infer<typeof UpdateVersionSchema>;