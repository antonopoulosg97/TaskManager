import {useNavigate, useParams} from "react-router";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import type {ProjectDetails, ProjectFormValues, UpdateProject} from "../schema.ts";
import {SavePen} from "lucide-react";
import ProjectForm from "../components/ProjectForm.tsx";
import {getProjectDetails, updateProject} from "../api.ts";
import {getUsers} from "../../users/api.ts";
import {useEffect, useState} from "react";
import type {UserSummary} from "../../users/schema.ts";
import {ApiError} from "../../../api/client.ts";
import Loading from "../../../components/ui/Loading.tsx";
import PageError from "../../../components/ui/PageError.tsx";
import {useAuth} from "../../auth/hooks/useAuth.ts";

const EditProjectPage = () => {


    const navigate = useNavigate();
    const {uuid} = useParams();

    const [project, setProject] = useState<ProjectDetails | null>(null);
    const [users, setUsers] = useState<UserSummary[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [saveError, setSaveError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [notFound, setNotFound] = useState<boolean>(false);
    const {user: currentUser} = useAuth();

    useEffect(() => {
        if (!uuid) return;
        setIsLoading(true);
        Promise.all([getProjectDetails(uuid), getUsers(1, 100)])
            .then(([projectData, usersPage]) => {
                setProject(projectData);
                setUsers(usersPage.data);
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

    const canEditProject = currentUser?.capabilities.includes("EDIT_PROJECT") ?? false;

    if (!canEditProject) return <PageError message="You do not have permission to edit projects." />;

    if (notFound) return <PageNotFound/>;

    if (error) return <PageError message={error}/>;

    if (isLoading || project === null || users === null) return <Loading/>;

    const isCreatorMember = project.members.some((member) => member.uuid === project.createdBy.uuid);

    const availableUsers = isCreatorMember
        ? users
        : users.filter((user) => user.uuid !== project.createdBy.uuid);

    const projectValues: ProjectFormValues = {
        name: project.name,
        description: project.description ?? "",
        status: project.status,
        dueDate: project.dueDate ?? "",
        membersUuids: project.members.filter(member => member.uuid !== project.createdBy.uuid)
            .map(member => member.uuid),

    }

    const handleCancel = () => {
        navigate(`/projects/${uuid}`);
    }
    const handleSubmit = (data: ProjectFormValues) => {
        const body: UpdateProject = {
            name: data.name,
            description: data.description !== "" ? data.description : null,
            membersUuids: isCreatorMember
                ? [...data.membersUuids, project.createdBy.uuid]
                : data.membersUuids,
            dueDate: data.dueDate !== "" ? data.dueDate : null,
            status: data.status,
        }
        setSaveError(null);
        updateProject(project.uuid, body)
            .then(() => navigate(`/projects/${uuid}`))
            .catch((e) => {
                setSaveError(e instanceof Error ? e.message : "Something went wrong");
            })
    };


    return (
        <>
            <div className="container mx-auto min-[400px]:py-14 flex justify-center">
                <ProjectForm
                    title="Edit Project"
                    defaultValues={projectValues}
                    users={availableUsers}
                    creatorUuid={project.createdBy.uuid}
                    saveError={saveError}
                    showStatus={true}
                    buttonLabel="Save"
                    buttonIcon={<SavePen size={16}/>}
                    onCancel={handleCancel}
                    onSubmit={handleSubmit}
                />

            </div>
        </>
    )
}

export default EditProjectPage;