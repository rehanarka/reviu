import { z } from "zod";

export const loginSchema = z.object({
  password: z
    .string({ error: "Password is required" })
    .trim()
    .min(1, { error: "Password is required" }),
});

export type LoginInput = z.infer<typeof loginSchema>;
