import StatusBadge from "../../../components/ui/StatusBadge.tsx";
import {Link, useParams} from "react-router";
import { MOCK_PROJECTS } from "../mockProjects.ts";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import PriorityBadge from "../../../components/ui/PriorityBadge.tsx";
import { formatDate } from "../../../utils/formatDate.ts";
import Button from "../../../components/ui/Button.tsx";

const ProjectDetailsPage = () => {

    const { uuid } = useParams();
    const project = MOCK_PROJECTS.find((p) => p.uuid === uuid);

    if (!project) {
        return <PageNotFound/>
    }

    return (
        <>
            <div className="container mx-auto py-8 px-4 ">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 ">
                   <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6 space-y-4">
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
                           <Button label="Create Task"  variant="secondary"/>
                       </div>

                       {project.tasks.length === 0 ? (
                           <div className="border border-dashed border-gray-300 rounded-md p-6 text-center">
                               <p className="text-gray-400 italic">No tasks</p>
                           </div>
                       ) : (
                           <div className="border p-2 max-h-96 overflow-y-auto  border-gray-300 rounded-md  ">
                               <div className="flex items-center justify-between px-2 pb-2 text-xs text-gray-500 ">
                                   <span>Title</span>
                                   <div className="flex items-center gap-2">
                                       <span className="w-24 text-center">Due</span>
                                       <span className="w-20 text-center">Priority</span>
                                       <span className="w-24 text-center">Status</span>
                                   </div>
                               </div>

                               <ul className="space-y-1.5 ">
                                   {project.tasks.map(task => (
                                       <li key={task.uuid}>
                                           <Link
                                               to={`/tasks/${task.uuid}`}
                                               className="flex items-center justify-between px-2 py-1.5 rounded hover:bg-gray-50"
                                           >
                                               <span>{task.name}</span>

                                               <div className="flex items-center gap-2">
                        <span className="w-24 text-center text-xs text-gray-500">
                            {task.dueDate ? formatDate(task.dueDate) : "—"}
                        </span>
                                                   <div className="w-20 flex justify-center">
                                                       <PriorityBadge priority={task.priority} />
                                                   </div>
                                                   <div className="w-24 flex justify-center">
                                                       <StatusBadge status={task.status} />
                                                   </div>
                                               </div>
                                           </Link>
                                       </li>
                                   ))}
                               </ul>
                           </div>
                       )}
                   </div>

                    <div className="bg-white rounded-lg shadow-md p-6">
                        <p>Due</p>
                        <p>12/12/2026</p>
                        <p>Members</p>
                        <ul>
                            <li>Takis</li>
                            <li>Lakis</li>
                            <li>Makis</li>
                        </ul>
                        <p>Created By</p>
                        <p>Giorgos, 02/12/2026</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProjectDetailsPage;