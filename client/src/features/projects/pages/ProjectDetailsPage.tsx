import StatusBadge from "../../../components/ui/StatusBadge.tsx";
import {Link, useParams} from "react-router";
import { MOCK_PROJECTS } from "../mockProjects.ts";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import Button from "../../../components/ui/Button.tsx";
import { SquarePen, Trash, SquareArrowLeftExit, SquareArrowRightEnter } from "lucide-react";
import TaskList from "../../tasks/components/TaskList.tsx";
import Card from "../../../components/ui/Card.tsx";
import ProjectSidebar from "../components/ProjectSidebar.tsx";


const ProjectDetailsPage = () => {

    const { uuid } = useParams();
    const project = MOCK_PROJECTS.find((p) => p.uuid === uuid);

    if (!project) {
        return <PageNotFound/>
    }

    const isManager = true;   // προσωρινό, μέχρι το login
    const isMember = false;   // προσωρινό



    return (
        <>
            <div className="container mx-auto py-8 px-4 ">
                <div className="flex justify-between items-center py-2 mb-2 px-4 ">
                    <Link to="/projects" className="hover:underline underline-offset-3">
                        Back
                    </Link>
                    <div className="flex items-center gap-2">
                        {isManager && (
                            isMember
                                ? <Button label="Leave" variant="leave" type="button" icon={<SquareArrowLeftExit size={16} />} />
                                : <Button label="Join" variant="join" type="button" icon={<SquareArrowRightEnter size={16} />} />
                        )}
                        <Button label="Edit" variant="edit" type="button" icon={<SquarePen size={16} />} />
                        <Button label="Delete" variant="delete" type="button" icon={<Trash size={16} />} />
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 ">
                    <Card addClass="lg:col-span-2 space-y-4">
                       <div className="flex items-center justify-between">
                           <h1 className="text-2xl font-medium">{project.name}</h1>
                           <StatusBadge status={project.status} />
                       </div>

                       {project.description ? (
                           <p className="text-gray-600">{project.description}</p>
                       ) : (
                           <p className="text-gray-400 italic">No description</p>
                       )}

                       <div className="flex items-center justify-between border-t pt-4">
                           <p className="font-medium">Tasks ({project.tasks.length})</p>
                           <Button label="Create Task"  variant="secondary" />
                       </div>

                       <TaskList tasks={project.tasks} />
                   </Card>


                    <ProjectSidebar project={project} />
                </div>
            </div>
        </>
    )
}

export default ProjectDetailsPage;