import z from "zod";

export const testSchema = z.object({
    name: z.string().trim().min(2),
    quantity: z.number().int().min(1).max(5),
}).strict();