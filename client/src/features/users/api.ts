import {
    type PaginatedUsers,
    paginatedUsersSchema, type UpdatePassword,
    type UpdateProfile,
    type UserReadOnly,
    userReadOnlySchema
} from "./schema.ts";
import {apiFetch} from "../../api/client.ts";

export async function getUsers(page: number = 1, pageSize: number = 10): Promise<PaginatedUsers> {
    const data = await apiFetch(`/users?pageNumber=${page}&pageSize=${pageSize}`);
    return paginatedUsersSchema.parse(data)
}

export async function getUser(uuid: string) : Promise<UserReadOnly>{
    const data = await apiFetch(`/users/${uuid}`);
    return userReadOnlySchema.parse(data)
}

export async function updateProfile(body : UpdateProfile): Promise<UserReadOnly> {
    const data = await apiFetch("/users/me", {method: "PUT", body: JSON.stringify(body)});
    return userReadOnlySchema.parse(data)
}

export async function updatePassword(body : UpdatePassword): Promise<void> {
    await apiFetch("/users/me/password", {method: "PUT", body: JSON.stringify(body)});
}