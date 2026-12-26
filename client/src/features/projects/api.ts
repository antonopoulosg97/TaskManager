import {
    type CreateProject,
    type PaginatedProjects, paginatedProjectsSchema, type ProjectDetails, projectDetailsSchema,
    type ProjectReadOnly, projectReadOnlySchema, type UpdateProject
} from "./schema.ts";
import {apiFetch} from "../../api/client.ts";

// GET
export async function getProjects(page: number, sortBy: string, myProjects: boolean): Promise<PaginatedProjects> {
    const data = await apiFetch(`/projects?pageNumber=${page}${sortBy ?
        `&sortBy=${sortBy}` : ""}${myProjects ? "&myProjects=true" : ""}`);
    return paginatedProjectsSchema.parse(data)
}

export async function getProjectDetails(uuid: string) : Promise<ProjectDetails> {
    const data = await apiFetch(`/projects/${uuid}`);
    return projectDetailsSchema.parse(data)
}

// POSTS
export async function createProject(body: CreateProject) : Promise<ProjectReadOnly>{
    const data = await apiFetch("/projects", {method: "POST", body: JSON.stringify(body)});
    return projectReadOnlySchema.parse(data)
}

export async function joinProject(uuid: string) : Promise<ProjectReadOnly> {
    const data = await apiFetch(`/projects/${uuid}/join`, {method: "POST"});
    return projectReadOnlySchema.parse(data)
}

export async function leaveProject(uuid: string) : Promise<ProjectReadOnly> {
    const data = await apiFetch(`/projects/${uuid}/leave`, {method: "POST"});
    return projectReadOnlySchema.parse(data)
}

// PUT
export async function updateProject(uuid: string, body: UpdateProject) : Promise<ProjectReadOnly> {
    const data = await apiFetch(`/projects/${uuid}`, {method: "PUT", body: JSON.stringify(body)});
    return projectReadOnlySchema.parse(data)
}


// DELETE
export async function deleteProject(uuid: string) :Promise<void> {
    await apiFetch(`/projects/${uuid}`, {method: "DELETE"});
}

