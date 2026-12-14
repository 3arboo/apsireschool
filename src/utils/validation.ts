import { z } from 'zod';

const PHONE_REGEX = /^(\+213|0)(5|6|7)[0-9]{8}$/;

export const stepOneSchema = z.object({
  fullName: z.string().trim().min(3),
  phone: z.string().trim().regex(PHONE_REGEX),
  email: z.string().trim().email().optional().or(z.literal('')),
  age: z.coerce.number().int().min(6).max(80),
});

export const stepTwoSchema = z.object({
  courseSlug: z.string().min(1),
  format: z.enum(['onsite', 'online', 'hybrid']),
});

export const stepThreeSchema = z.object({
  notes: z.string().trim().max(1000).optional().or(z.literal('')),
});

export const registrationSchema = stepOneSchema.merge(stepTwoSchema).merge(stepThreeSchema);

export type RegistrationFormValues = z.infer<typeof registrationSchema>;
