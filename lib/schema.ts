import * as z from "zod";

export const formSchema = z.object({
  name: z
    .string({
      message: "Invalid Type.",
    })
    .min(2, {
      message: "Name must be at least 2 characters.",
    })
    .max(20, {
      message: "Name cannot be more than 20 characters.",
    })
    .refine((value) => value.trim() !== "", {
      message: "Name must not be empty",
    })
    .refine((value) => /^[A-Za-z\s]+$/.test(value), {
      message: "Name must not contain numbers or special characters",
    }),
  email: z
    .string()
    .email({
      message: "Invalid Email Type.",
    })
    .min(5, {
      message: "Email must be at least 5 characters.",
    })
    .max(30, {
      message: "Email cannot be more than 30 characters.",
    })
    .refine((value) => value.trim() !== "", {
      message: "Email must not be empty",
    }),
  message: z
    .string({
      message: "Invalid Type.",
    })
    .min(10, {
      message: "Message must be at least 10 characters.",
    })
    .max(250, {
      message: "Message cannot be more than 250 characters.",
    })
    .refine((value) => value.trim() !== "", {
      message: "Message must not be empty",
    })
    .refine((value) => !/^\d+$/.test(value), {
      message: "Message must not contain only numbers",
    }),
});
