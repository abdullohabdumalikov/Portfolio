import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Ism kamida 2 ta belgidan iborat bo'lishi kerak."),
  email: z.string().trim().email("To'g'ri email manzil kiriting."),
  phone: z.string().trim().optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Xabar kamida 10 ta belgidan iborat bo'lishi kerak.")
    .max(1200, "Xabar 1200 ta belgidan oshmasin."),
});

export type ContactPayload = z.infer<typeof contactSchema>;
