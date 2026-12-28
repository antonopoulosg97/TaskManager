import StatusBadge from "../../../components/ui/StatusBadge.tsx";
import {Link, useNavigate, useParams} from "react-router";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import Button from "../../../components/ui/Button.tsx";
import TaskList from "../../tasks/components/TaskList.tsx";
import Card from "../../../components/ui/Card.tsx";
import DetailsSidebar from "../../../components/ui/DetailsSidebar.tsx";
import DetailsActions from "../../../components/ui/DetailsActions.tsx";
import {useEffect, useState} from "react";
import ConfirmDialog from "../../../components/ui/ConfirmDialog.tsx";
import type {ProjectDetails} from "../schema.ts";
import {deleteProject, getProjectDetails, joinProject, leaveProject} from "../api.ts";
import Loading from "../../../components/ui/Loading.tsx";
import {ApiError} from "../../../api/client.ts";
import {useAuth} from "../../auth/hooks/useAuth.ts";
import PageError from "../../../components/ui/PageError.tsx";




const ProjectDetailsPage = () => {

    const { uuid } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const canEditProject = user?.capabilities.includes("EDIT_PROJECT") ?? false;
    const canDeleteProject = user?.capabilities.includes("DELETE_PROJECT") ?? false;
    const canManageTasks = user?.capabilities.includes("MANAGE_TASKS") ?? false;

    const [project, setProject] = useState<ProjectDetails | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [notFound, setNotFound] = useState<boolean>(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isLeaveOpen, setIsLeaveOpen] = useState(false);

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

    if (notFound) return <PageNotFound />;

    if (error) return <PageError message={error}/>;

    if (isLoading || project === null) return <Loading />;

    const handleCreateTask = () => {
        navigate(`/projects/${project.uuid}/tasks/new`);
    };

    const handleEditProject = () => {
        navigate(`/projects/${project.uuid}/edit`);
    };

    const handleOpenDelete = () => {
        setIsDeleteOpen(true);
    };

    const handleCancelDelete = () => {
        setIsDeleteOpen(false);
    };

    const handleDelete = () => {
        deleteProject(project.uuid)
            .then(() => navigate("/projects"))
            .catch((e) => {
                setError(e instanceof Error ? e.message : "Something went wrong");
                setIsDeleteOpen(false);
            });
    };

    const handleJoin = () => {
        joinProject(project.uuid)
            .then(() => getProjectDetails(project.uuid))
            .then((data) => setProject(data))
            .catch((e) => {
                setError(e instanceof Error ? e.message : "Something went wrong");
            });
    };

    const handleOpenLeave = () => {
        setIsLeaveOpen(true);
    };

    const handleCancelLeave = () => {
        setIsLeaveOpen(false);
    };

    const handleLeave = () => {
        leaveProject(project.uuid)
            .then(() => getProjectDetails(project.uuid))
            .then((data) => setProject(data))
            .catch((e) => {
                setError(e instanceof Error ? e.message : "Something went wrong");
            })
            .finally(() => setIsLeaveOpen(false));
    };

    const isMember = project.members.some((member) => member.uuid === user?.uuid);



    return (
        <>
            <div className="container mx-auto py-8 px-4 ">
                <div className="flex flex-col items-start gap-3 min-[400px]:flex-row min-[400px]:justify-between min-[400px]:items-center py-2 mb-2 px-4">
                    <Link to="/projects" className="hover:underline underline-offset-3">
                        Back
                    </Link>
                    <DetailsActions
                        canEdit={canEditProject}
                        canDelete={canDeleteProject}
                        isMember={isMember}
                        onEdit={handleEditProject}
                        onDelete={handleOpenDelete}
                        onJoin={handleJoin}
                        onLeave={handleOpenLeave}

                    />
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
                           {canManageTasks && isMember && (
                               <Button label="Create Task" onClick={handleCreateTask}  variant="secondary" />
                           )}

                       </div>

                       <TaskList tasks={project.tasks} />
                   </Card>


                    <DetailsSidebar
                        dueDate={project.dueDate}
                        members={project.members}
                        createdBy={project.createdBy}
                        createdAt={project.createdAt}
                        membersLabel="Members"
                    />
                </div>
                {isDeleteOpen && <ConfirmDialog
                    onCancel={handleCancelDelete}
                    onConfirm={handleDelete}
                    message="Are you sure you want to delete this project?"
                    confirmLabel="Delete"

                />}
                {isLeaveOpen && <ConfirmDialog
                    onCancel={handleCancelLeave}
                    onConfirm={handleLeave}
                    message="Leaving will remove you from all tasks and delete the tasks you created. Are you sure?"
                    confirmLabel="Leave"
                />}
            </div>
        </>
    )
}

export default ProjectDetailsPage;