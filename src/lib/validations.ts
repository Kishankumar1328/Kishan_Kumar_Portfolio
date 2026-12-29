import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Please enter your full name.')
    .max(120, 'Name must be 120 characters or fewer.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('Please enter a valid email address.'),
  services: z.array(z.string()),
  otherService: z.string().max(120),
  message: z
    .string()
    .trim()
    .min(1, 'Please share a brief overview of your project or inquiry.')
    .max(4000, 'Message must be 4000 characters or fewer.'),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
