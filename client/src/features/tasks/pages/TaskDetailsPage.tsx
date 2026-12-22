import {Link, useNavigate, useParams} from "react-router";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import { MOCK_TASKS } from "../mockTasks.ts";
import Card from "../../../components/ui/Card.tsx";
import DetailsSidebar from "../../../components/ui/DetailsSidebar.tsx";
import DetailsActions from "../../../components/ui/DetailsActions.tsx";
import {useState} from "react";
import ConfirmDialog from "../../../components/ui/ConfirmDialog.tsx";
import {MOCK_PROJECTS} from "../../projects/mockProjects.ts";

const TaskDetailsPage = () => {

    const navigate = useNavigate();
    const { uuid } = useParams();
    const task = MOCK_TASKS.find((t) => t.uuid === uuid);

    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const isManager = true; // προσωρινό, μέχρι το login

    if (!task) {
        return <PageNotFound/>
    }

    const handleOpenDelete = () => {
        setIsDeleteOpen(true);
    }
    const handleCancelDelete = () => {
        setIsDeleteOpen(false);
    }
    const handleConfirmDelete = () => {
        // προσωρινό: όταν έρθει το API, εδώ θα γίνεται το DELETE /tasks/{uuid}
        const index = MOCK_TASKS.findIndex((t) => t.uuid === task.uuid);
        MOCK_TASKS.splice(index, 1);

        const project = MOCK_PROJECTS.find((p) => p.uuid === task.projectUuid);
        if (project) {
            const projectTaskIndex = project.tasks.findIndex((t) => t.uuid === task.uuid);
            project.tasks.splice(projectTaskIndex, 1);
        }

        navigate(`/projects/${task.projectUuid}`);
    };

    const handleEdit = () => {
        navigate(`/tasks/${task.uuid}/edit`);
    }


    return (
        <>
            <div className="container mx-auto py-8 px-4">
                <div className="flex justify-between items-center py-2 mb-2 px-2">
                    <Link to={`/projects/${task.projectUuid}`} className="hover:underline underline-offset-3">
                        Back
                    </Link>
                    <DetailsActions isManager={isManager} onEdit={handleEdit} onDelete={handleOpenDelete} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card addClass="md:col-span-2 space-y-4">
                        <div className="border-b space-y-2 pb-2">
                            <h1 className="text-2xl">{task.name}</h1>
                        </div>
                        {task.description ? (
                            <p className="text-gray-600">{task.description}</p>
                        ) : (
                            <p className="text-gray-400 italic">No description</p>
                        )}
                    </Card>


                        <DetailsSidebar
                            priority={task.priority}
                            status={task.status}
                            dueDate={task.dueDate}
                            members={task.members}
                            createdBy={task.createdBy}
                            createdAt={task.createdAt}
                            membersLabel="Assigned to"
                            badgeSize="md"
                        />

                </div>

                {isDeleteOpen && <ConfirmDialog
                    onCancel={handleCancelDelete}
                    onConfirm={handleConfirmDelete}
                    message="Are you sure you want to delete this task?"
                    confirmLabel="Delete"

                />}

            </div>
        </>
    )
}

export default TaskDetailsPage;