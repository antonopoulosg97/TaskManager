import {useEffect, useState} from "react";
import type {PaginatedUsers} from "../schema.ts";
import {getUsers} from "../api.ts";

export const useUsers = (page: number, sortBy: string, descending: boolean, search: string, canViewUsers: boolean) => {
    const [result, setResult] = useState<PaginatedUsers | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        if (!canViewUsers) return;
        setIsLoading(true);
        getUsers(page, 10, sortBy, descending, search)
            .then((data) => {
                setResult(data);
                setError(null);
            })
            .catch((e) => {
                setError(e instanceof Error ? e.message : "Something went wrong");
            })
            .finally(() => setIsLoading(false));
    }, [page, sortBy, descending, search]);

    return {result, error, isLoading};
}