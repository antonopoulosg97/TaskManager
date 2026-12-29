import {
    type AdminUpdateUser,
    type PaginatedUsers,
    paginatedUsersSchema, type UpdatePassword,
    type UpdateProfile,
    type UserReadOnly,
    userReadOnlySchema
} from "./schema.ts";
import {apiFetch} from "../../api/client.ts";
// GET
export async function getUsers(page: number = 1, pageSize: number = 10, sortBy: string = "Lastname", descending: boolean = false, search: string = ""): Promise<PaginatedUsers> {
    const data = await apiFetch(`/users?pageNumber=${page}&pageSize=${pageSize}&sortBy=${sortBy}&descending=${descending}&search=${encodeURIComponent(search)}`, {});
    return paginatedUsersSchema.parse(data)
}

export async function getUser(uuid: string) : Promise<UserReadOnly>{
    const data = await apiFetch(`/users/${uuid}`);
    return userReadOnlySchema.parse(data)
}

// PUT
export async function updateProfile(body : UpdateProfile): Promise<UserReadOnly> {
    const data = await apiFetch("/users/me", {method: "PUT", body: JSON.stringify(body)});
    return userReadOnlySchema.parse(data)
}

export async function adminUpdateProfile(uuid: string, body : AdminUpdateUser) : Promise<UserReadOnly> {
    const data = await apiFetch(`/users/${uuid}`, {method: "PUT", body: JSON.stringify(body)});
    return userReadOnlySchema.parse(data)
}

export async function updatePassword(body : UpdatePassword): Promise<void> {
    await apiFetch("/users/me/password", {method: "PUT", body: JSON.stringify(body)});
}

// DELETE
export async function deleteUser(uuid: string) : Promise<void> {
    await apiFetch(`/users/${uuid}`, {method: "DELETE"});
}