import {useNavigate, useSearchParams} from "react-router";
import Button from "../../../components/ui/Button.tsx";
import ProjectCard from "../components/ProjectCard.tsx";
import Pagination from "../../../components/ui/Pagination.tsx";
import SortDropDown from "../components/SortDropDown.tsx";
import type {PaginatedProjects} from "../schema.ts";
import {useEffect, useState} from "react";
import {getProjects} from "../api.ts";
import Loading from "../../../components/ui/Loading.tsx";
import {useAuth} from "../../auth/hooks/useAuth.ts";
import PageError from "../../../components/ui/PageError.tsx";

const ProjectsPage = () => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const sortBy = searchParams.get("sortBy") ?? "";
    const myProjects = searchParams.get("myProjects") === "true";
    const { user } = useAuth();
    const canCreateProject = user?.capabilities.includes("CREATE_PROJECT") ?? false;
    const canSeeAllProjects = user?.capabilities.includes("VIEW_PROJECTS") ?? false;

    const [result, setResult] = useState<PaginatedProjects | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        setIsLoading(true)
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



    const handleCreate = () => {
        navigate("/projects/new");
    }
    const handleToggleMyProjects = () => {
        const params = new URLSearchParams(searchParams);
        if (myProjects) params.delete("myProjects");
        else params.set("myProjects", "true");
        params.delete("page");
        setSearchParams(params);
    }

    if (error) return <PageError message={error}/>;


    if (isLoading || result === null) return <Loading />

    return (
        <div className="flex-1 flex flex-col container mx-auto px-4 py-8">
            <div className="flex flex-col gap-3 min-[405px]:flex-row min-[405px]:justify-between min-[405px]:items-center mb-6">
                <h2 className="text-2xl font-bold">{myProjects ? "My Projects" : "Projects"}</h2>
                <div className="flex items-center gap-3">
                    <SortDropDown sortBy={sortBy} />
                    {canSeeAllProjects && (
                        <Button
                            label={myProjects ? "All projects" : "My projects"}
                            variant="edit"
                            onClick={handleToggleMyProjects}
                        />
                    )}
                    {canCreateProject && (<Button label="Create Project" variant="edit" onClick={handleCreate} />) }

                </div>
            </div>


            {result.data.length === 0 ? (
                <div className="flex-1 flex items-center justify-center ">
                    <p className="text-2xl">No Projects Available</p>
                </div>

            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-6">
                    {result.data.map((project) => (
                        <ProjectCard key={project.uuid} project={project} />
                    ))}
                </div>
            )}



            <div className="mt-auto pt-8">
                {result.totalPages > 0 && (
                    <Pagination page={page} totalPages={result.totalPages} />
                )}
            </div>
        </div>
    );
};

export default ProjectsPage;