import type {UserReadOnly, UserSummary} from "./schema.ts";

export const MOCK_USERS: UserSummary[] = [
    { uuid: "u1",  username: "giorgos",     firstname: "Giorgos",     lastname: "Antonopoulos", phoneNumber: "6932124567" },
    { uuid: "u2",  username: "maria",       firstname: "Maria",       lastname: "Papadopoulou", phoneNumber: null },
    { uuid: "u3",  username: "nikos",       firstname: "Nikos",       lastname: "Georgiou",     phoneNumber: null },
    { uuid: "u4",  username: "eleni",       firstname: "Eleni",       lastname: "Konstantinou", phoneNumber: "6911111111" },
    { uuid: "u5",  username: "dimitris",    firstname: "Dimitris",    lastname: "Nikolaou",     phoneNumber: "6922222222" },
    { uuid: "u6",  username: "katerina",    firstname: "Katerina",    lastname: "Ioannou",      phoneNumber: null },
    { uuid: "u7",  username: "kostas",      firstname: "Kostas",      lastname: "Vasileiou",    phoneNumber: "6933333333" },
    { uuid: "u8",  username: "sofia",       firstname: "Sofia",       lastname: "Dimitriou",    phoneNumber: null },
    { uuid: "u9",  username: "panagiotis",  firstname: "Panagiotis",  lastname: "Athanasiou",   phoneNumber: "6944444444" },
    { uuid: "u10", username: "anna",        firstname: "Anna",        lastname: "Christodoulou", phoneNumber: null },
    { uuid: "u11", username: "vasilis",     firstname: "Vasilis",     lastname: "Pappas",       phoneNumber: "6955555555" },
    { uuid: "u12", username: "christina",   firstname: "Christina",   lastname: "Makri",        phoneNumber: null },
    { uuid: "u13", username: "michalis",    firstname: "Michalis",    lastname: "Karalis",      phoneNumber: "6966666666" },
    { uuid: "u14", username: "georgia",     firstname: "Georgia",     lastname: "Alexiou",      phoneNumber: null },
    { uuid: "u15", username: "thanos",      firstname: "Thanos",      lastname: "Lambrou",      phoneNumber: "6977777777" },
    { uuid: "u16", username: "despoina",    firstname: "Despoina",    lastname: "Stavrou",      phoneNumber: null },
    { uuid: "u17", username: "stelios",     firstname: "Stelios",     lastname: "Michailidis",  phoneNumber: "6988888888" },
    { uuid: "u18", username: "ioanna",      firstname: "Ioanna",      lastname: "Theodorou",    phoneNumber: null },
    { uuid: "u19", username: "alexandros",  firstname: "Alexandros",  lastname: "Petrou",       phoneNumber: "6999999999" },
    { uuid: "u20", username: "eirini",      firstname: "Eirini",      lastname: "Kyriakou",     phoneNumber: null },
];
export const MOCK_USER: UserReadOnly = {
    ...MOCK_USERS[0],
    role: "MANAGER",
    createdAt: "2026-09-01T10:00:00Z",
};