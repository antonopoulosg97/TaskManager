import {
    type PaginatedProjects, paginatedProjectsSchema, type ProjectDetails, projectDetailsSchema,
    type ProjectReadOnly, projectReadOnlySchema
} from "./schema.ts";
import {apiFetch} from "../../api/client.ts";

export async function getProjects(page: number, sortBy: string): Promise<PaginatedProjects> {
    const data = await apiFetch(`/projects?pageNumber=${page}${sortBy ? `&sortBy=${sortBy}` : ""}`);
    return paginatedProjectsSchema.parse(data)
}

export async function getProjectDetails(uuid: string) : Promise<ProjectDetails> {
    const data = await apiFetch(`/projects/${uuid}`);
    return projectDetailsSchema.parse(data)
}

export async function joinProject(uuid: string) : Promise<ProjectReadOnly> {
    const data = await apiFetch(`/projects/${uuid}/join`, {method: 'POST'});
    return projectReadOnlySchema.parse(data)
}

export async function leaveProject(uuid: string) : Promise<ProjectReadOnly> {
    const data = await apiFetch(`/projects/${uuid}/leave`, {method: 'POST'});
    return projectReadOnlySchema.parse(data)
}


export async function deleteProject(uuid: string) :Promise<void> {
    await apiFetch(`/projects/${uuid}`, {method: 'DELETE'});
}

