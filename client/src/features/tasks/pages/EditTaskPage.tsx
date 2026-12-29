import TaskForm from "../components/TaskForm.tsx";
import {useNavigate, useParams} from "react-router";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import type {TaskFormValues, TaskReadOnly, UpdateTask} from "../schema.ts";
import {SavePen} from "lucide-react";
import {useEffect, useState} from "react";
import type {ProjectReadOnly} from "../../projects/schema.ts";
import {getTask, updateTask} from "../api.ts";
import {getProjectDetails} from "../../projects/api.ts";
import {ApiError} from "../../../api/client.ts";
import Loading from "../../../components/ui/Loading.tsx";
import PageError from "../../../components/ui/PageError.tsx";
import {useAuth} from "../../auth/hooks/useAuth.ts";

const EditTaskPage = () => {
    const navigate = useNavigate();
    const {uuid} = useParams();
    const [task, setTask] = useState<TaskReadOnly | null>(null)
    const [project, setProject] = useState<ProjectReadOnly | null>(null)
    const [notFound,setNotFound] = useState(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [saveError, setSaveError] = useState<string | null>(null);

    const {user: currentUser} = useAuth();

    useEffect(() => {
        if(!uuid) return;
        setIsLoading(true);
        getTask(uuid)
            .then((taskData) =>{
                setTask(taskData);
                return getProjectDetails(taskData.projectUuid);
            })
            .then((projectData) =>{
                setProject(projectData)
                setError(null)
            })
            .catch((e) =>{
                if(e instanceof ApiError && e.status === 404){
                    setNotFound(true);
                }else {
                    setError(e instanceof Error ? e.message : "Something went wrong");
                }
            })
            .finally(() => setIsLoading(false));
    },[uuid])

    if (notFound) return <PageNotFound/>

    if (error) return <PageError message={error}/>;

    if (isLoading || task === null || project === null) return <Loading/>

    const isAdmin = currentUser?.capabilities.includes("MANAGE_USERS") ?? false;
    const canManageTasks = currentUser?.capabilities.includes("MANAGE_TASKS") ?? false;
    const canEdit = canManageTasks && (task.createdBy.uuid === currentUser?.uuid || isAdmin);

    if (!canEdit) return <PageError message="You do not have permission to edit this task." />;


    const taskValues : TaskFormValues = {
        name: task.name,
        description: task.description ?? "",
        priority: task.priority,
        status: task.status,
        dueDate: task.dueDate ?? "",
        membersUuids: task.members.map((member) => member.uuid),
    }


    const handleSubmit = (data: TaskFormValues) => {
        const body : UpdateTask = {
            name: data.name,
            description: data.description !== "" ? data.description : null,
            priority: data.priority,
            membersUuids: data.membersUuids,
            dueDate: data.dueDate !== "" ? data.dueDate : null,
            status: data.status,
        }
        setSaveError(null);
        updateTask(task.uuid,body)
            .then((task) => navigate(`/tasks/${task.uuid}`))
            .catch((e) =>{
                setSaveError(e instanceof Error ? e.message : "Something went wrong");
            })
    };

    const handleCancel = () => {
        navigate(`/tasks/${task.uuid}`);
    }

    return(
        <>
            <div className="container mx-auto min-[400px]:py-14 flex justify-center">
                <TaskForm
                    title={`Edit ${task.name}`}
                    defaultValues={taskValues}
                    projectMembers={project.members}
                    saveError={saveError}
                    showStatus={true}
                    buttonLabel={"Save"}
                    buttonIcon={<SavePen size={16} />}
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                />
            </div>
        </>
    )
}

export default EditTaskPage;