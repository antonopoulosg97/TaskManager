import { z } from "zod";
import {projectTaskPrioritySchema, workStatusSchema} from "../../schemas/common.ts";
import {userSummarySchema} from "../users/schema.ts";

export const taskSummarySchema = z.object({
    uuid: z.string(),
    name: z.string(),
    status: workStatusSchema,
    priority: projectTaskPrioritySchema,
    dueDate: z.string().nullable(),
    createdBy: userSummarySchema,
});

export const taskReadOnlySchema = z.object({
    uuid: z.string(),
    projectUuid: z.string(),
    name: z.string(),
    description: z.string().nullable(),
    priority: projectTaskPrioritySchema,
    status: workStatusSchema,
    dueDate: z.string().nullable(),
    members: z.array(userSummarySchema),
    createdBy: userSummarySchema,
    createdAt: z.string(),
    projectName: z.string(),
});

export const taskFormSchema = z.object({
    name: z.string().trim()
        .min(2, "Name must be between 2 and 60 characters.")
        .max(60, "Name must be between 2 and 60 characters."),
    description: z.string().trim()
        .max(400, "Description must be maximum 400 characters."),
    priority: projectTaskPrioritySchema,
    status: workStatusSchema,
    dueDate: z.string(),
    membersUuids: z.array(z.string()),
});

export type TaskFormValues  = z.infer<typeof taskFormSchema>;
export type TaskSummary = z.infer<typeof taskSummarySchema>;
export type TaskReadOnly = z.infer<typeof taskReadOnlySchema>;