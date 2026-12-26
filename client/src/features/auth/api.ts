import type {LoginValues} from "../users/schema.ts";
import {type TokenResponse, tokenSchema} from "./schema.ts";
import {apiFetch} from "../../api/client.ts";

export async function login(body: LoginValues): Promise<TokenResponse> {
    const data = await apiFetch("/auth/login", {method: "POST", body: JSON.stringify(body)});
    return tokenSchema.parse(data);
}