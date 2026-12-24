import {type PaginatedUsers, paginatedUsersSchema} from "./schema.ts";
import {apiFetch} from "../../api/client.ts";

export async function getUsers(page: number = 1, pageSize: number = 10): Promise<PaginatedUsers> {
    const data = await apiFetch(`/users?pageNumber=${page}&pageSize=${pageSize}`);
    return paginatedUsersSchema.parse(data)
}