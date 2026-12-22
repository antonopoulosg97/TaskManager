import type { UserReadOnly } from "./schema.ts";

export const MOCK_USERS: UserReadOnly[] = [
    { uuid: "u1",  username: "giorgos",    firstname: "Giorgos",    lastname: "Antonopoulos",  phoneNumber: "6912345678", role: "MANAGER",  createdAt: "2026-09-01T10:00:00Z" },
    { uuid: "u2",  username: "maria",      firstname: "Maria",      lastname: "Papadopoulou",  phoneNumber: null,         role: "MANAGER",  createdAt: "2026-09-02T10:00:00Z" },
    { uuid: "u3",  username: "nikos",      firstname: "Nikos",      lastname: "Georgiou",      phoneNumber: null,         role: "EMPLOYEE", createdAt: "2026-09-03T10:00:00Z" },
    { uuid: "u4",  username: "eleni",      firstname: "Eleni",      lastname: "Konstantinou",  phoneNumber: "6911111111", role: "EMPLOYEE", createdAt: "2026-09-05T10:00:00Z" },
    { uuid: "u5",  username: "dimitris",   firstname: "Dimitris",   lastname: "Nikolaou",      phoneNumber: "6922222222", role: "ADMIN",    createdAt: "2026-08-20T10:00:00Z" },
    { uuid: "u6",  username: "katerina",   firstname: "Katerina",   lastname: "Ioannou",       phoneNumber: null,         role: "EMPLOYEE", createdAt: "2026-09-10T10:00:00Z" },
    { uuid: "u7",  username: "kostas",     firstname: "Kostas",     lastname: "Vasileiou",     phoneNumber: "6933333333", role: "MANAGER",  createdAt: "2026-09-12T10:00:00Z" },
    { uuid: "u8",  username: "sofia",      firstname: "Sofia",      lastname: "Dimitriou",     phoneNumber: null,         role: "EMPLOYEE", createdAt: "2026-09-15T10:00:00Z" },
    { uuid: "u9",  username: "panagiotis", firstname: "Panagiotis", lastname: "Athanasiou",    phoneNumber: "6944444444", role: "EMPLOYEE", createdAt: "2026-09-18T10:00:00Z" },
    { uuid: "u10", username: "anna",       firstname: "Anna",       lastname: "Christodoulou", phoneNumber: null,         role: "EMPLOYEE", createdAt: "2026-09-20T10:00:00Z" },
    { uuid: "u11", username: "vasilis",    firstname: "Vasilis",    lastname: "Pappas",        phoneNumber: "6955555555", role: "MANAGER",  createdAt: "2026-09-22T10:00:00Z" },
    { uuid: "u12", username: "christina",  firstname: "Christina",  lastname: "Makri",         phoneNumber: null,         role: "EMPLOYEE", createdAt: "2026-09-25T10:00:00Z" },
    { uuid: "u13", username: "michalis",   firstname: "Michalis",   lastname: "Karalis",       phoneNumber: "6966666666", role: "EMPLOYEE", createdAt: "2026-10-01T10:00:00Z" },
    { uuid: "u14", username: "georgia",    firstname: "Georgia",    lastname: "Alexiou",       phoneNumber: null,         role: "EMPLOYEE", createdAt: "2026-10-03T10:00:00Z" },
    { uuid: "u15", username: "thanos",     firstname: "Thanos",     lastname: "Lambrou",       phoneNumber: "6977777777", role: "MANAGER",  createdAt: "2026-10-06T10:00:00Z" },
    { uuid: "u16", username: "despoina",   firstname: "Despoina",   lastname: "Stavrou",       phoneNumber: null,         role: "EMPLOYEE", createdAt: "2026-10-09T10:00:00Z" },
    { uuid: "u17", username: "stelios",    firstname: "Stelios",    lastname: "Michailidis",   phoneNumber: "6988888888", role: "EMPLOYEE", createdAt: "2026-10-12T10:00:00Z" },
    { uuid: "u18", username: "ioanna",     firstname: "Ioanna",     lastname: "Theodorou",     phoneNumber: null,         role: "EMPLOYEE", createdAt: "2026-10-15T10:00:00Z" },
    { uuid: "u19", username: "alexandros", firstname: "Alexandros", lastname: "Petrou",        phoneNumber: "6999999999", role: "EMPLOYEE", createdAt: "2026-10-18T10:00:00Z" },
    { uuid: "u20", username: "eirini",     firstname: "Eirini",     lastname: "Kyriakou",      phoneNumber: null,         role: "EMPLOYEE", createdAt: "2026-10-21T10:00:00Z" },
];

export const MOCK_USER: UserReadOnly = MOCK_USERS[0];