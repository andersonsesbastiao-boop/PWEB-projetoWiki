import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(3, "O nome deve ter no mínimo 3 caracteres."),
  email: z.email("Digite um email válido."),
  password: z.string().min(6, "A senha precisa ter no mínimo 6 digitos."),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string(),
});