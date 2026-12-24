// GET
import {type CreateTask, type TaskReadOnly, taskReadOnlySchema, type UpdateTask} from "./schema.ts";
import {apiFetch} from "../../api/client.ts";

export async function getTask(uuid: string) : Promise<TaskReadOnly> {
    const data = await apiFetch(`/tasks/${uuid}`);
    return taskReadOnlySchema.parse(data)
}

// POST
export async function createTask(body: CreateTask) : Promise<TaskReadOnly> {
    const data = await apiFetch("/tasks", {method: "POST", body: JSON.stringify(body)})
    return taskReadOnlySchema.parse(data)
}

// PUT
export async function updateTask(uuid: string, body: UpdateTask) : Promise<TaskReadOnly> {
    const data = await apiFetch(`/tasks/${uuid}`, {method: "PUT", body: JSON.stringify(body)})
    return taskReadOnlySchema.parse(data)
}

// DELETE
export async function deleteTask(uuid: string) : Promise<void> {
     await apiFetch(`/tasks/${uuid}`, {method: "DELETE"});
}