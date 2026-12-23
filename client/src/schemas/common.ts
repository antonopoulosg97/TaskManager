import {z} from "zod";

export const workStatusSchema = z.enum(["Todo", "InProgress", "Done", "Cancelled"]);
export const projectTaskPrioritySchema = z.enum(["Low", "Medium", "High", "Critical"]);

export const paginatedSchema = <T extends z.ZodType>(itemSchema: T) =>
    z.object({
        data: z.array(itemSchema),
        totalRecords: z.number(),
        pageNumber: z.number(),
        pageSize: z.number(),
        totalPages: z.number(),
    });


export type WorkStatus = z.infer<typeof workStatusSchema>;
export type ProjectTaskPriority = z.infer<typeof projectTaskPrioritySchema>;