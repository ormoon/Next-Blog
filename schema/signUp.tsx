import { z } from "zod";

export const GenderEnum = ["Male", "Female", "Other"] as const;

export const signUpFormSchema = z
  .object({
    first_name: z
      .string()
      .trim()
      .min(2, "First name must be at least 2 characters")
      .max(50, "First name must be under 50 characters"),
    last_name: z
      .string()
      .trim()
      .min(2, "Last name must be at least 2 characters")
      .max(50, "Last name must be under 50 characters"),
    email: z.email({
      pattern: z.regexes.rfc5322Email,
      message: "Invalid email address",
    }),
    gender: z.enum(GenderEnum),
    date_of_birth: z
      .string()
      .optional()
      .refine(
        (val) => {
          if (!val) return true;
          const d = new Date(val);
          if (isNaN(d.getTime()) || d > new Date()) return false;
          const today = new Date();
          let age = today.getFullYear() - d.getFullYear();
          const m = today.getMonth() - d.getMonth();
          if (m < 0 || (m === 0 && today.getDate() < d.getDate())) age--;
          return age >= 13;
        },
        { message: "DOB must be valid and age ≥ 13" }
      ),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[a-z]/, "Must include lowercase")
      .regex(/[A-Z]/, "Must include uppercase")
      .regex(/[0-9]/, "Must include number")
      .regex(/[^a-zA-Z0-9]/, "Must include special char"),
    confirm_password: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirm_password) {
      ctx.addIssue({
        path: ["confirm_password"],
        message: "Passwords do not match",
        code: "custom",
      });
    }
  });

export type SignUpFormInput = z.input<typeof signUpFormSchema>;
