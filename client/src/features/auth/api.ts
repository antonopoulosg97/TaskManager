import {type LoginValues, type UserReadOnly, userReadOnlySchema} from "../users/schema.ts";
import {type SignUp, type TokenResponse, tokenSchema} from "./schema.ts";
import {apiFetch} from "../../api/client.ts";

export async function login(body: LoginValues): Promise<TokenResponse> {
    const data = await apiFetch("/auth/login", {method: "POST", body: JSON.stringify(body)});
    return tokenSchema.parse(data);
}

export async function signUp(body: SignUp) : Promise<UserReadOnly>{
    const data = await apiFetch("/auth/register", {method: "POST", body: JSON.stringify(body)});
    return userReadOnlySchema.parse(data);
}