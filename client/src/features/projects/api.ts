import {type PaginatedProjects, paginatedProjectsSchema} from "./schema.ts";
import {apiFetch} from "../../api/client.ts";

export async function getProjects(page: number, sortBy: string): Promise<PaginatedProjects> {
    const path = `/projects?pageNumber=${page}${sortBy ? `&sortBy=${sortBy}` : ""}`;
    const data = await apiFetch(path);
    return paginatedProjectsSchema.parse(data)
}