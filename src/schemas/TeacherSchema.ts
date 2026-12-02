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

export const UpdateTeacherSchema = TeacherSchema.omit({
  teacher_id: true,
}).partial();

export type UpdateTeacherInput = z.infer<typeof UpdateTeacherSchema>;