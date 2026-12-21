import {useNavigate, useSearchParams} from "react-router";
import Button from "../../../components/ui/Button.tsx";
import ProjectCard from "../components/ProjectCard.tsx";
import Pagination from "../../../components/ui/Pagination.tsx";
import SortDropDown from "../components/SortDropDown.tsx";
import { MOCK_PROJECTS } from "../mockProjects.ts"
import type {ProjectReadOnly} from "../schema.ts";
import type {WorkStatus} from "../../../schemas/common.ts";

const PAGE_SIZE = 9;

const STATUS_ORDER: Record<WorkStatus, number> = {
    Todo: 1,
    InProgress: 2,
    Done: 3,
    Cancelled: 4,
};

// προσωρινό: όταν έρθει το API, την ταξινόμηση θα την κάνει ο server
const sortProjects = (projects: ProjectReadOnly[], sortBy: string) => {
    const copy = [...projects];

    if (sortBy === "DueDate") {
        return copy.sort((a, b) => {
            if (a.dueDate === null) return 1;   // χωρίς προθεσμία → στο τέλος
            if (b.dueDate === null) return -1;
            return a.dueDate.localeCompare(b.dueDate);
        });
    }

    if (sortBy === "CreatedAt") {
        return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt)); // νεότερα πρώτα
    }

    // default: κατά status
    return copy.sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);
};

const ProjectsPage = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const page = Number(searchParams.get("page")) || 1;
    const sortBy = searchParams.get("sortBy") ?? "";

    const sortedProjects = sortProjects(MOCK_PROJECTS, sortBy);
    const totalPages = Math.ceil(sortedProjects.length / PAGE_SIZE);
    const pageProjects = sortedProjects.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const isManager = true; //Προσωρινο

    const handleCreate = () => {
        navigate("/projects/new");
    }

    return (
        <div className="flex-1 flex flex-col container mx-auto px-4 py-8">
            <div className="flex flex-col gap-3 min-[405px]:flex-row min-[405px]:justify-between min-[405px]:items-center mb-6">
                <h2 className="text-2xl font-bold">Projects</h2>
                <div className="flex items-center gap-3">
                    <SortDropDown sortBy={sortBy} />
                    {isManager && (<Button label="Create Project" variant="primary" onClick={handleCreate} />) }

                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-6">
                {pageProjects.map((project) => (
                    <ProjectCard key={project.uuid} project={project} />
                ))}
            </div>

            <div className="mt-auto pt-8">
                <Pagination page={page} totalPages={totalPages} />
            </div>
        </div>
    );
};

export default ProjectsPage;