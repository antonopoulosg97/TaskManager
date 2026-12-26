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


export type TokenResponse = z.infer<typeof tokenSchema>
export type AuthUser = {
    uuid: string;
    username: string;
    role: string;
    capabilities: string[];
}