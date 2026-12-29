import {useEffect, useState} from "react";
import type {TaskReadOnly} from "../schema.ts";
import {getTask} from "../api.ts";
import {ApiError} from "../../../api/client.ts";

export const useTask = (uuid: string | undefined) => {
    const [task, setTask] = useState<TaskReadOnly | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [notFound, setNotFound] = useState<boolean>(false);

    useEffect(() => {
        if (!uuid) return;
        setIsLoading(true);
        getTask(uuid)
            .then((data) => {
                setTask(data);
                setError(null);
            })
            .catch((e) => {
                if (e instanceof ApiError && e.status === 404) {
                    setNotFound(true);
                } else {
                    setError(e instanceof Error ? e.message : "Something went wrong");
                }
            })
            .finally(() => setIsLoading(false));
    }, [uuid]);

    return {task, isLoading, error, setError, notFound};
}