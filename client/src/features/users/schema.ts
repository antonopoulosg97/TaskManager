import { z } from "zod";
import {paginatedSchema} from "../../schemas/common.ts";

export const userSummarySchema = z.object({
    uuid: z.string(),
    username: z.string(),
    firstname: z.string(),
    lastname: z.string(),
    phoneNumber: z.string().nullable(),
});

export const userReadOnlySchema = userSummarySchema.extend({
    role: z.string(),
    createdAt: z.string(),
});

export const profileFormSchema = z.object({
    firstname: z.string().trim()
        .min(2, "Firstname must be between 2 and 30 characters.")
        .max(30, "Firstname must be between 2 and 30 characters."),
    lastname: z.string().trim()
        .min(2, "Lastname must be between 2 and 40 characters.")
        .max(40, "Lastname must be between 2 and 40 characters."),
    phoneNumber: z.string().trim()
        .refine((value) => value === "" || /^(?=.{10,15}$)\+?[0-9]+( [0-9]+)*$/.test(value),
            "Phone number must be 10 to 15 characters: digits, spaces and an optional + at the start."),
});

export const passwordSchema = z.string()
    .min(8, "Password must be between 8 and 72 characters.")
    .max(72, "Password must be between 8 and 72 characters.")
    .regex(/(?=.*?[A-Z])(?=.*?[a-z])(?=.*?\d)(?=.*?\W)/,
        "Password must contain at least one uppercase, one lowercase, one digit, and one special character");

export const registerSchema = profileFormSchema.extend({
    username: z.string().trim()
        .min(2, "Username must be between 2 and 50 characters.")
        .max(50, "Username must be between 2 and 50 characters."),
    password: passwordSchema,
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
});

export const changePasswordSchema = z.object({
    oldPassword: z.string().min(1, "Current password is required."),
    newPassword: passwordSchema,
    confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
});

export const loginSchema = z.object({
    username: z.string().trim().min(1, "Username is required."),
    password: z.string().min(1, "Password is required."),
});

export const paginatedUsersSchema = paginatedSchema(userReadOnlySchema)

export const updateProfileSchema = z.object({
    firstname: z.string(),
    lastname: z.string(),
    phoneNumber: z.string().nullable(),
})

export const ROLE_IDS :Record<string, number> = {
    ADMIN: 1,
    MANAGER: 2,
    EMPLOYEE: 3
}

export const adminUserFormSchema = profileFormSchema.extend({
    role: z.string(),
})

export const adminUpdateUserSchema = updateProfileSchema.extend({
    roleId: z.number(),
})

export const updatePasswordSchema = z.object({
    oldPassword: z.string(),
    newPassword: z.string(),
})


export type AdminUserFormValues = z.infer<typeof adminUserFormSchema>;
export type AdminUpdateUser = z.infer<typeof adminUpdateUserSchema>;
export type UpdatePassword = z.infer<typeof updatePasswordSchema>;
export type UpdateProfile = z.infer<typeof updateProfileSchema>;
export type PaginatedUsers = z.infer<typeof paginatedUsersSchema>
export type LoginValues = z.infer<typeof loginSchema>;
export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
export type ProfileFormValues = z.infer<typeof profileFormSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type UserSummary = z.infer<typeof userSummarySchema>;
export type UserReadOnly = z.infer<typeof userReadOnlySchema>;