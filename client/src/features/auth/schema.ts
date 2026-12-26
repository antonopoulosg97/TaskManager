import {z} from "zod";

export const tokenSchema = z.object({
    token: z.string(),
    expiresAt: z.string(),
})

export type TokenResponse = z.infer<typeof tokenSchema>