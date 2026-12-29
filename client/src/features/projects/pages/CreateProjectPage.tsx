import ProjectForm from "../components/ProjectForm.tsx";
import type {CreateProject, ProjectFormValues} from "../schema.ts";
import {SquarePlus} from "lucide-react";
import {Navigate, useNavigate} from "react-router";
import {useEffect, useState} from "react";
import type {UserSummary} from "../../users/schema.ts";
import {getUsers} from "../../users/api.ts";
import Loading from "../../../components/ui/Loading.tsx";
import {createProject} from "../api.ts";
import {useAuth} from "../../auth/hooks/useAuth.ts";
import PageError from "../../../components/ui/PageError.tsx";


const EMPTY_PROJECT: ProjectFormValues = {
    name: "",
    description: "",
    status: "Todo",
    dueDate: "",
    membersUuids: [],
};



const CreateProjectPage = () => {

    const navigate = useNavigate();
    const [users, setUsers] = useState<UserSummary [] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [saveError, setSaveError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { user } = useAuth();

    useEffect(() => {
        setIsLoading(true);
        getUsers(1, 100)
            .then((result) => {
                setUsers(result.data)
                setError(null)
            })
            .catch((e) => {
                setError(e instanceof Error ? e.message : "Something went wrong");
            })
            .finally(() => setIsLoading(false));
    },[])

    if (user === null) return <Navigate to="/" replace />;

    if (!user.capabilities.includes("CREATE_PROJECT")) return <PageError message="You do not have permission to create projects." />;

    if (error) return <PageError message={error}/>;

    if (isLoading || users === null) return <Loading />;


    const handleSubmit = (data: ProjectFormValues) => {
        const body : CreateProject = {
            name: data.name,
            description: data.description !== "" ? data.description : null,
            dueDate: data.dueDate !== "" ? data.dueDate : null,
            membersUuids: data.membersUuids
        }
        setSaveError(null);
        createProject(body)
            .then((project) => navigate(`/projects/${project.uuid}`))
            .catch((e) => {
                setSaveError(e instanceof Error ? e.message : "Something went wrong");
            })

    };

    const handleCancel = () => {
        navigate("/projects");
    };

    return (
        <>
            <div className="container mx-auto min-[400px]:py-14 flex justify-center">
                <ProjectForm
                    title="Create Project"
                    defaultValues={EMPTY_PROJECT}
                    users={users}
                    creatorUuid={user.uuid}
                    saveError={saveError}
                    showStatus={false}
                    buttonLabel="Create"
                    buttonIcon={<SquarePlus size={16} />}
                    onCancel={handleCancel}
                    onSubmit={handleSubmit}
                />
            </div>
        </>
    )
}

export default CreateProjectPage;