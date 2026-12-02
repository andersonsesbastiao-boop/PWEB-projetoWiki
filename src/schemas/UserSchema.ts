import { z } from "zod";

export const UserSchema = z.object({
  user_id: z.number().int(),

  name: z.string().min(1, "Nome é obrigatório"),

  email: z.string().email("E-mail inválido"),

  password: z.string().min(1, "Senha é obrigatória"),

  registration_date: z.coerce.date(),

  status: z.string().min(1, "Status é obrigatório"),
});

export type UserType = z.infer<typeof UserSchema>;

export const CreateUserSchema = UserSchema.omit({
  user_id: true,
  registration_date: true,
});

export type CreateUserInput = z.infer<typeof CreateUserSchema>;

export const UpdateUserSchema = CreateUserSchema.partial();

export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;