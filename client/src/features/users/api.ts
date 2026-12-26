import {type PaginatedUsers, paginatedUsersSchema, type UserReadOnly, userReadOnlySchema} from "./schema.ts";
import {apiFetch} from "../../api/client.ts";

export async function getUsers(page: number = 1, pageSize: number = 10): Promise<PaginatedUsers> {
    const data = await apiFetch(`/users?pageNumber=${page}&pageSize=${pageSize}`);
    return paginatedUsersSchema.parse(data)
}

export async function getUser(uuid: string) : Promise<UserReadOnly>{
    const data = await apiFetch(`/users/${uuid}`);
    return userReadOnlySchema.parse(data)
}