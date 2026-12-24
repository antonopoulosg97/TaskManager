import { z } from "zod";
import {paginatedSchema, workStatusSchema} from "../../schemas/common.ts";
import {userSummarySchema} from "../users/schema.ts";
import {taskSummarySchema} from "../tasks/schema.ts";



export const projectReadOnlySchema = z.object({
    uuid: z.string(),
    name: z.string(),
    description: z.string().nullable(),
    status: workStatusSchema,
    dueDate: z.string().nullable(),
    members: z.array(userSummarySchema),
    createdBy: userSummarySchema,
    createdAt: z.string(),
    taskCount: z.number(),
});

export const projectDetailsSchema = projectReadOnlySchema.extend({
    tasks: z.array(taskSummarySchema),
});

export const projectFormSchema = z.object({
    name: z.string().trim()
        .min(2, "Name must be between 2 and 60 characters.")
        .max(60, "Name must be between 2 and 60 characters."),
    description: z.string().trim()
        .max(400, "Description must be maximum 400 characters." ),
    status: workStatusSchema,
    dueDate: z.string(),
    membersUuids: z.array(z.string())
});

export const createProjectSchema = z.object({
    name: z.string(),
    description: z.string().nullable(),
    membersUuids: z.array(z.string()),
    dueDate: z.string().nullable(),
})

export const updateProjectSchema = createProjectSchema.extend({
    status: workStatusSchema,
})


export const paginatedProjectsSchema = paginatedSchema(projectReadOnlySchema);

export type CreateProject = z.infer<typeof createProjectSchema>
export type UpdateProject = z.infer<typeof updateProjectSchema>
export type PaginatedProjects = z.infer<typeof paginatedProjectsSchema>;
export type ProjectFormValues  = z.infer<typeof projectFormSchema>;
export type ProjectReadOnly = z.infer<typeof projectReadOnlySchema>;
export type ProjectDetails = z.infer<typeof projectDetailsSchema>;