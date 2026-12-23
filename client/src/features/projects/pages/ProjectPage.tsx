import {useNavigate, useSearchParams} from "react-router";
import Button from "../../../components/ui/Button.tsx";
import ProjectCard from "../components/ProjectCard.tsx";
import Pagination from "../../../components/ui/Pagination.tsx";
import SortDropDown from "../components/SortDropDown.tsx";
import type {PaginatedProjects} from "../schema.ts";
import {useEffect, useState} from "react";
import {getProjects} from "../api.ts";

const ProjectsPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const sortBy = searchParams.get("sortBy") ?? "";

    const [result, setResult] = useState<PaginatedProjects | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(()=> {
        const loadResults = async () => {
            try{
                const data = await getProjects(page, sortBy);
                setResult(data);
                setError(null);
            }catch(e){
                setError(e instanceof Error ? e.message : "Something went wrong");
            }
        }
        loadResults();
    },[page, sortBy]);

    const isManager = true; //Προσωρινο

    const handleCreate = () => {
        navigate("/projects/new");
    }

    if (error) return <p>{error}</p>;


    return (
        <div className="flex-1 flex flex-col container mx-auto px-4 py-8">
            <div className="flex flex-col gap-3 min-[405px]:flex-row min-[405px]:justify-between min-[405px]:items-center mb-6">
                <h2 className="text-2xl font-bold">Projects</h2>
                <div className="flex items-center gap-3">
                    <SortDropDown sortBy={sortBy} />
                    {isManager && (<Button label="Create Project" variant="primary" onClick={handleCreate} />) }

                </div>
            </div>

            {result === null ? <p>Loading...</p> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-6">
                    {result.data.map((project) => (
                        <ProjectCard key={project.uuid} project={project} />
                    ))}
                </div>
            )}


            <div className="mt-auto pt-8">
                {result && (
                    <Pagination page={page} totalPages={result.totalPages} />
                )}
            </div>
        </div>
    );
};

export default ProjectsPage;