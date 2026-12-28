import {Link, useNavigate, useParams} from "react-router";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import Card from "../../../components/ui/Card.tsx";
import DetailsSidebar from "../../../components/ui/DetailsSidebar.tsx";
import DetailsActions from "../../../components/ui/DetailsActions.tsx";
import {useEffect, useState} from "react";
import ConfirmDialog from "../../../components/ui/ConfirmDialog.tsx";
import type {TaskReadOnly} from "../schema.ts";
import {deleteTask, getTask} from "../api.ts";
import {ApiError} from "../../../api/client.ts";
import Loading from "../../../components/ui/Loading.tsx";
import {useAuth} from "../../auth/hooks/useAuth.ts";
import PageError from "../../../components/ui/PageError.tsx";

const TaskDetailsPage = () => {

    const navigate = useNavigate();
    const { uuid } = useParams();
    const [task, setTask] = useState<TaskReadOnly | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)
    const [notFound, setNotFound] = useState<boolean>(false)
    const { user } = useAuth();

    const [isDeleteOpen, setIsDeleteOpen] = useState(false);


    useEffect(() => {
        if(!uuid) return;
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
            .finally(() => setIsLoading(false))
    },[uuid])

    if(notFound) return <PageNotFound />

    if (error) return <PageError message={error}/>;

    if(isLoading || task === null) return <Loading />

    const canManageUsers = user?.capabilities.includes("MANAGE_USERS") ?? false;
    const isCreator = task.createdBy.uuid === user?.uuid;
    const canManageTasks = user?.capabilities.includes("MANAGE_TASKS") ?? false;
    const canEditOrDeleteTask = canManageTasks && (isCreator || canManageUsers);

    const handleOpenDelete = () => {
        setIsDeleteOpen(true);
    }
    const handleCancelDelete = () => {
        setIsDeleteOpen(false);
    }
    const handleConfirmDelete = () => {
       deleteTask(task.uuid)
           .then(() => navigate(`/projects/${task.projectUuid}`))
           .catch((e) => {
               setIsDeleteOpen(false)
               setError(e instanceof Error ? e.message : "Something went wrong");
           })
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
                    <DetailsActions
                        canEdit={canEditOrDeleteTask}
                        canDelete={canEditOrDeleteTask}
                        onEdit={handleEdit}
                        onDelete={handleOpenDelete} />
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