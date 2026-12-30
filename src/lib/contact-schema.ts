import { z } from "zod";

// Shared by the contact form and the server function that stores the message.
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email.")
    .max(255, "Email is too long.")
    .email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please add a subject.").max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(2000, "Message is too long (2000 characters max)."),
  // Hidden field a person leaves empty; bots tend to fill it.
  website: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
