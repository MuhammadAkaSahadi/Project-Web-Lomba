// src/validations/auth-validation.ts
import z from "zod";

export const loginSchemaForm = z.object({
    email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valdid email address"),
    password: z.string().min(1, "Password is required").min(8, "Password must be at least 8 characters long"),
})

// Manual
// export type LoginForm = {
//     email: string;
//     password: string;
// }

// Dengan Zod
export type LoginForm = z.infer<typeof loginSchemaForm>;