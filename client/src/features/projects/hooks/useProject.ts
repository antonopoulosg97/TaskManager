import {useEffect, useState} from "react";
import type {ProjectDetails} from "../schema.ts";
import {getProjectDetails} from "../api.ts";
import {ApiError} from "../../../api/client.ts";

export const useProject = (uuid: string | undefined) => {
    const [project, setProject] = useState<ProjectDetails | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [notFound, setNotFound] = useState<boolean>(false);

    useEffect(() => {
        if (!uuid) return;
        setIsLoading(true);
        getProjectDetails(uuid)
            .then((data) => {
                setProject(data);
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

    return {project, setProject, isLoading, error, setError, notFound};
}