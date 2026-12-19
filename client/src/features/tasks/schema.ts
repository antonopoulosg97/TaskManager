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

export type TaskSummary = z.infer<typeof taskSummarySchema>;
export type TaskReadOnly = z.infer<typeof taskReadOnlySchema>;