import {z} from "zod";

export const tokenSchema = z.object({
    token: z.string(),
    expiresAt: z.string(),
})

export const tokenClaimsSchema = z.object({
    sub: z.string(),
    unique_name: z.string(),
    role: z.string(),
    capability: z.array(z.string()),
    exp: z.number(),
})

export const signUpSchema = z.object({
    username: z.string(),
    password: z.string(),
    firstname: z.string(),
    lastname: z.string(),
    phoneNumber: z.string().nullable(),
})

export type SignUp = z.infer<typeof signUpSchema>
export type TokenResponse = z.infer<typeof tokenSchema>
export type AuthUser = {
    uuid: string;
    username: string;
    role: string;
    capabilities: string[];
}