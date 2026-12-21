import StatusBadge from "../../../components/ui/StatusBadge.tsx";
import {Link, useNavigate, useParams} from "react-router";
import { MOCK_PROJECTS } from "../mockProjects.ts";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import Button from "../../../components/ui/Button.tsx";
import TaskList from "../../tasks/components/TaskList.tsx";
import Card from "../../../components/ui/Card.tsx";
import DetailsSidebar from "../../../components/ui/DetailsSidebar.tsx";
import DetailsActions from "../../../components/ui/DetailsActions.tsx";
import {useState} from "react";
import ConfirmDialog from "../../../components/ui/ConfirmDialog.tsx";
import {MOCK_USER} from "../../users/mockUser.ts";


const ProjectDetailsPage = () => {

    const { uuid } = useParams();
    const [project, setProject] = useState(() => MOCK_PROJECTS.find((p) => p.uuid === uuid));
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [isLeaveOpen, setIsLeaveOpen] = useState(false);

    const navigate = useNavigate();

    const handleCreateTask = () => {
        navigate(`/projects/${uuid}/tasks/new`);
    };
    const handleEditProject = () => {
        navigate(`/projects/${uuid}/edit`)
    };
    const handleOpenDelete = () => {
        setIsDeleteOpen(true);
    }
    const handleCancelDelete = () => {
        setIsDeleteOpen(false);
    };
    const handleDelete = () => {
        const index = MOCK_PROJECTS.findIndex((p) => p.uuid === uuid);
        MOCK_PROJECTS.splice(index, 1);
        navigate("/projects");
    };



    if (!project) {
        return <PageNotFound/>
    }

    const handleJoin = () => {
        const updatedProject = { ...project, members: [...project.members, MOCK_USER] };

        const index = MOCK_PROJECTS.findIndex((p) => p.uuid === project.uuid);
        MOCK_PROJECTS[index] = updatedProject;

        setProject(updatedProject);
    }

    const handleOpenLeave = () => {
        setIsLeaveOpen(true);
    }
    const handleCancelLeave = () => {
        setIsLeaveOpen(false);
    };
    const handleLeave = () => {
        // προσωρινό: όταν έρθει το API, εδώ θα γίνεται το POST /projects/{uuid}/leave
        const updatedProject = {
            ...project,
            members: project.members.filter((member) => member.uuid !== MOCK_USER.uuid),
            tasks: project.tasks.filter((task) => task.createdBy.uuid !== MOCK_USER.uuid),
        };

        const index = MOCK_PROJECTS.findIndex((p) => p.uuid === project.uuid);
        MOCK_PROJECTS[index] = updatedProject;

        setProject(updatedProject);
        setIsLeaveOpen(false);
    };

    const isManager = true;   // προσωρινό, μέχρι το login
    const isMember = project.members.some((member) => member.uuid === MOCK_USER.uuid);
    const isCreator = project.createdBy.uuid === MOCK_USER.uuid;



    return (
        <>
            <div className="container mx-auto py-8 px-4 ">
                <div className="flex flex-col items-start gap-3 min-[400px]:flex-row min-[400px]:justify-between min-[400px]:items-center py-2 mb-2 px-4">
                    <Link to="/projects" className="hover:underline underline-offset-3">
                        Back
                    </Link>
                    <DetailsActions
                        isManager={isManager}
                        isMember={isMember}
                        onEdit={handleEditProject}
                        onDelete={handleOpenDelete}
                        onJoin={handleJoin}
                        onLeave={handleOpenLeave}
                        isCreator={isCreator}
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
                           {isManager && isMember && (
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