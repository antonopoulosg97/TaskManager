import type {ProjectDetails} from "./schemas.ts";


const giorgos = { uuid: "u1", username: "giorgos", firstname: "Giorgos", lastname: "Antonopoulos", phoneNumber: null };
const maria   = { uuid: "u2", username: "maria",   firstname: "Maria",   lastname: "Papadopoulou", phoneNumber: null };
const nikos   = { uuid: "u3", username: "nikos",   firstname: "Nikos",   lastname: "Georgiou",     phoneNumber: null };

export const MOCK_PROJECTS: ProjectDetails[] = [
    {
        uuid: "p1",
        name: "Website Redesign",
        description: "Νέο design για την εταιρική ιστοσελίδα, με έμφαση στο mobile.",
        status: "InProgress",
        dueDate: "2027-01-20",
        members: [giorgos, maria, nikos],
        createdBy: giorgos,
        createdAt: "2026-11-02T10:00:00Z",
        taskCount: 4,
        tasks: [
            { uuid: "t1", name: "Homepage layout", status: "Done",       priority: "High",     dueDate: "2026-11-20", createdBy: giorgos },
            { uuid: "t2", name: "Login page",      status: "InProgress", priority: "Medium",   dueDate: "2026-12-30", createdBy: maria },
            { uuid: "t3", name: "Mobile menu",     status: "Todo",       priority: "Low",      dueDate: null,         createdBy: giorgos },
            { uuid: "t4", name: "Fix footer bug",  status: "Todo",       priority: "Critical", dueDate: "2026-12-20", createdBy: nikos },
        ],
    },
    {
        uuid: "p2",
        name: "Mobile App",
        description: null,
        status: "Todo",
        dueDate: null,
        members: [maria],
        createdBy: maria,
        createdAt: "2026-12-01T09:30:00Z",
        taskCount: 0,
        tasks: [],
    },
    {
        uuid: "p3",
        name: "Data Migration",
        description: "Μεταφορά της παλιάς βάσης σε PostgreSQL.",
        status: "Done",
        dueDate: "2026-12-10",
        members: [giorgos, nikos],
        createdBy: nikos,
        createdAt: "2026-10-15T14:00:00Z",
        taskCount: 2,
        tasks: [
            { uuid: "t5", name: "Export old data", status: "Done", priority: "High",   dueDate: "2026-11-30", createdBy: nikos },
            { uuid: "t6", name: "Import & verify", status: "Done", priority: "Medium", dueDate: "2026-12-08", createdBy: giorgos },
        ],
    },
    {
        uuid: "p4",
        name: "Marketing Campaign",
        description: "Μεταφορά της παλιάς βάσης σε PostgreSQL.Μεταφορά της παλιάς βάσης σε PostgreSQL.Μεταφορά της παλιάς βάσης σε PostgreSQL.Μεταφορά της παλιάς βάσης σε PostgreSQL.",
        status: "Done",
        dueDate: "2026-12-28",
        members: [giorgos],
        createdBy: giorgos,
        createdAt: "2026-10-15T14:00:00Z",
        taskCount: 0,
        tasks: [],
    },
    {
        uuid: "p5",
        name: "Internal Wiki",
        description: null,
        status: "Cancelled",
        dueDate: "2026-12-28",
        members: [giorgos],
        createdBy: giorgos,
        createdAt: "2026-10-15T14:00:00Z",
        taskCount: 0,
        tasks: [],
    },
    {
        uuid: "p6",
        name: "Customer Portal",
        description: null,
        status: "Todo",
        dueDate: "2026-12-28",
        members: [giorgos],
        createdBy: giorgos,
        createdAt: "2026-10-15T14:00:00Z",
        taskCount: 0,
        tasks: [],
    },
];