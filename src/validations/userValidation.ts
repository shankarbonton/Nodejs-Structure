import { z } from "zod";

export const createUserSchema = z.object({
    body: z.object({
        id: z.string().uuid("Invalid UUID format").optional(),
        name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name cannot exceed 100 characters"),
        email: z.email("Invalid email format"),
        password: z.string().min(6, "Password must be at least 6 characters").optional().nullable(),
    }).strict(),
});
