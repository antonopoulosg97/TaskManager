import {useEffect, useState} from "react";
import type {PaginatedProjects} from "../schema.ts";
import {getProjects} from "../api.ts";

export const useProjects = (page: number, sortBy: string, myProjects: boolean) => {
    const [result, setResult] = useState<PaginatedProjects | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        setIsLoading(true);
        getProjects(page, sortBy, myProjects)
            .then((data) => {
                setResult(data);
                setError(null);
            })
            .catch((e) => {
                setError(e instanceof Error ? e.message : "Something went wrong");
            })
            .finally(() => setIsLoading(false));
    }, [page, sortBy, myProjects]);

    return {result, error, isLoading};
}