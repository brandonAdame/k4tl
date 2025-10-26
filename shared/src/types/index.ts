import type { contactSchema } from "@shared/schemas/contact";
import * as z from "zod";

export type ApiResponse = {
  message: string;
  success: true;
};

export type ContactFormData = z.infer<typeof contactSchema>;
