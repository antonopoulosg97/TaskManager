import {z} from "zod";

export const workStatusSchema = z.enum(["Todo", "InProgress", "Done", "Cancelled"]);
export const projectTaskPrioritySchema = z.enum(["Low", "Medium", "High", "Critical"]);



export type WorkStatus = z.infer<typeof workStatusSchema>;
export type ProjectTaskPriority = z.infer<typeof projectTaskPrioritySchema>;