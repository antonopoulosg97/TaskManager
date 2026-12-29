import {useNavigate, useParams} from "react-router";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import TaskForm from "../components/TaskForm.tsx";
import {type CreateTask, type TaskFormValues} from "../schema.ts";
import {SquarePlus} from "lucide-react";
import {useEffect, useState} from "react";
import {createTask} from "../api.ts";
import type { ProjectReadOnly} from "../../projects/schema.ts";
import {getProjectDetails} from "../../projects/api.ts";
import {ApiError} from "../../../api/client.ts";
import Loading from "../../../components/ui/Loading.tsx";
import PageError from "../../../components/ui/PageError.tsx";
import {useAuth} from "../../auth/hooks/useAuth.ts";

const EMPTY_TASK: TaskFormValues = {
    name: "",
    description: "",
    priority: "Medium",
    status: "Todo",
    dueDate: "",
    membersUuids: [],
};

const CreateTaskPage = () => {

    const navigate = useNavigate();
    const { uuid } = useParams();
    const [project,setProject] = useState<ProjectReadOnly | null>(null)
    const [notFound,setNotFound] = useState(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [saveError, setSaveError] = useState<string | null>(null);
    const {user: currentUser} = useAuth();

    useEffect(() => {
        if(!uuid) return;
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
    },[uuid])

    const canManageTasks = currentUser?.capabilities.includes("MANAGE_TASKS") ?? false;

    if (!canManageTasks) return <PageError message="You do not have permission to create tasks." />;

    if (notFound) return <PageNotFound />;

    if (error) return <PageError message={error}/>;

    if (isLoading || project === null) return <Loading />;


    const handleSubmit = (data: TaskFormValues) => {
        const body: CreateTask = {
            projectUuid: project.uuid,
            name: data.name,
            description: data.description !== "" ? data.description : null,
            priority: data.priority,
            dueDate: data.dueDate !== "" ? data.dueDate : null,
            membersUuids: data.membersUuids,
        }
        setSaveError(null);
        createTask(body)
            .then((task) => navigate(`/tasks/${task.uuid}`))
            .catch((e) => {
                setSaveError(e instanceof Error ? e.message : "Something went wrong");
            })
    };

    const handleCancel = () => {
        navigate(`/projects/${project.uuid}`);
    };

    return (
        <div className="container mx-auto min-[400px]:py-14 flex justify-center">
            <TaskForm
                title={`Create Task in ${project.name}`}
                defaultValues={EMPTY_TASK}
                projectMembers={project.members}
                saveError={saveError}
                buttonLabel={"Create"}
                buttonIcon={<SquarePlus size={16} />}
                showStatus={false}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
            />
        </div>
    );
};

export default CreateTaskPage;