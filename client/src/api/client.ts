import {getToken} from "./token.ts";

const API_URL = import.meta.env.VITE_API_URL



export class ApiError extends Error {
    status: number;

    constructor(message: string, status: number) {
        super(message);
        this.status = status;
    }
}
let onUnauthorized: (() => void) | null = null;

export const setOnUnauthorized = (handler: (() => void) | null): void => {
    onUnauthorized = handler;
}


export async function apiFetch(path: string, options: RequestInit = {}): Promise<unknown> {
    const token = getToken();
    const res = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {})
        }
    }).catch(() => {
        throw new Error("Connection failed. Please check your internet and try again.");
    });

    if (!res.ok) {
        if (res.status === 401 && path !== "/auth/login") onUnauthorized?.();
        const problem = await res.json().catch(() => null)
        throw new ApiError(problem?.detail ?? "Something went wrong", res.status)
    }

    if (res.status === 204) return null;

    return res.json();
}