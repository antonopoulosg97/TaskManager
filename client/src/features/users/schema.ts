import { z } from "zod";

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

export type UserSummary = z.infer<typeof userSummarySchema>;
export type UserReadOnly = z.infer<typeof userReadOnlySchema>;