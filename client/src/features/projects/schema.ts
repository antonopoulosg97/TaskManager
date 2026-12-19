import { z } from "zod";
import {workStatusSchema} from "../../schemas/common.ts";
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


export type ProjectReadOnly = z.infer<typeof projectReadOnlySchema>;
export type ProjectDetails = z.infer<typeof projectDetailsSchema>;