import { z } from "zod";

const name = z
  .string()
  .trim()
  .min(1, "This field is required")
  .max(50, "Must be 50 characters or fewer");

const optionalLimit = z.enum(["50", "100", "250", "500", "1000", "unlimited", "other"]);

export const signupSchema = z
  .object({
    organization_name: z
      .string()
      .trim()
      .min(2, "Enter your platform name")
      .max(255, "Must be 255 characters or fewer"),
    subdomain: z
      .string()
      .trim()
      .toLowerCase()
      .min(3, "Use at least 3 characters")
      .max(10, "Use 10 characters or fewer")
      .regex(
        /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
        "Use lowercase letters, numbers and hyphens only",
      ),
    first_name: name,
    last_name: name,
    email: z.string().trim().email("Enter a valid email address").max(254),
    password: z.string().min(8, "Minimum 8 characters").max(128),
    password_confirm: z.string().min(8, "Confirm your password").max(128),
    agree_terms: z
      .boolean()
      .refine((value) => value === true, "You must accept the terms to continue"),
  })
  .refine((values) => values.password === values.password_confirm, {
    message: "Passwords do not match",
    path: ["password_confirm"],
  });

export type SignupValues = z.infer<typeof signupSchema>;

export const quoteRequestSchema = z.object({
  institution_name: z.string().trim().min(2, "Enter your institution name").max(255),
  contact_name: z.string().trim().min(2, "Enter the contact person's name").max(255),
  email: z.string().trim().email("Enter a valid email address").max(254),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
  students_needed: optionalLimit,
  instructors_needed: optionalLimit,
  courses_needed: optionalLimit,
  message: z.string().trim().max(4000).optional(),
});

export type QuoteRequestValues = z.infer<typeof quoteRequestSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(254),
  subject: z.string().trim().min(2, "Enter a subject").max(200),
  message: z.string().trim().min(10, "Tell us a little more").max(4000),
});

export type ContactValues = z.infer<typeof contactSchema>;
