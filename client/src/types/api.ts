export type WorkStatus = "Todo" | "InProgress" | "Done" | "Cancelled";
export type ProjectTaskPriority = "Low" | "Medium" | "High" | "Critical";

export interface UserReadOnlyDTO {
    uuid: string;
    username: string;
    firstname: string;
    lastname: string;
    phoneNumber: string | null;
    role: string;
    createdAt: string;
}

export interface TaskReadOnlyDTO {
    uuid: string;
    projectUuid: string;
    name: string;
    description: string | null;
    priority: ProjectTaskPriority;
    status: WorkStatus;
    dueDate: string | null;
    members: UserSummaryDTO[];
    createdBy: UserSummaryDTO;
    createdAt: string;
    projectName: string;
}

export interface ProjectReadOnlyDTO{
    uuid: string;
    name: string;
    description: string | null;
    status: WorkStatus;
    dueDate: string | null;
    members: UserSummaryDTO[];
    createdBy: UserSummaryDTO;
    createdAt: string;
    taskCount: number;
}

export interface UserSummaryDTO {
    uuid: string;
    username: string;
    firstname: string;
    lastname: string;
    phoneNumber: string | null;
}

export interface TaskSummaryDTO {
    uuid: string;
    name: string;
    status: WorkStatus;
    priority: ProjectTaskPriority;
    dueDate: string | null;
    createdBy: UserSummaryDTO;
}

export interface ProjectDetailsDTO extends ProjectReadOnlyDTO{
    tasks: TaskSummaryDTO[];
}


