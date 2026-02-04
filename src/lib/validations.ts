import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["STUDENT", "TEACHER", "PARENT"]).default("STUDENT"),
  grade: z.number().min(1).max(12).optional(),
  school: z.string().optional(),
});

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const doubtSchema = z.object({
  title: z.string().min(10, "Title must be at least 10 characters").max(200),
  description: z.string().min(20, "Description must be at least 20 characters"),
  subject: z.enum([
    "MATH",
    "PHYSICS",
    "CHEMISTRY",
    "BIOLOGY",
    "COMPUTER_SCIENCE",
    "ENGLISH",
    "HISTORY",
    "GEOGRAPHY",
    "ECONOMICS",
    "OTHER",
  ]),
  chapter: z.string().optional(),
  topic: z.string().optional(),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).default("MEDIUM"),
  code: z.string().optional(),
  codeLanguage: z.string().optional(),
  anonymous: z.boolean().default(false),
  images: z.array(z.string()).default([]),
});

export const answerSchema = z.object({
  content: z.string().min(10, "Answer must be at least 10 characters"),
  code: z.string().optional(),
  images: z.array(z.string()).default([]),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type DoubtInput = z.infer<typeof doubtSchema>;
export type AnswerInput = z.infer<typeof answerSchema>;
