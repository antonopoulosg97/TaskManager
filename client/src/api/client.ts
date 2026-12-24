const API_URL = import.meta.env.VITE_API_URL
const TOKEN = import.meta.env.VITE_TOKEN


export class ApiError extends Error {
    status: number;

    constructor(message: string, status: number) {
        super(message);
        this.status = status;
    }
}

export async function apiFetch(path: string, options: RequestInit = {}): Promise<unknown> {
    const res = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${TOKEN}`
        }
    })

    if (!res.ok) {
        const problem = await res.json().catch(() => null)
        throw new ApiError(problem?.detail ?? "Something went wrong", res.status)
    }

    if (res.status === 204) return null;

    return res.json();
}