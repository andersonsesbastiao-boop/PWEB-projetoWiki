import { z } from "zod";

export const StudentSchema = z.object({
    student_id: z.number().int(),

    user_id: z.number().int(),

    enrollment: z.number().int(),

    course: z.string().min(1, "Curso é obrigatório"),

    semester: z.number().int().min(1, "Semestre inválido"),
});

export type StudentType = z.infer<typeof StudentSchema>;

export const CreateStudentSchema = StudentSchema;

export type CreateStudentInput = z.infer<typeof CreateStudentSchema>;

export const UpdateStudentSchema = StudentSchema.omit({
    student_id: true,
}).partial();

export type UpdateStudentInput = z.infer<typeof UpdateStudentSchema>;