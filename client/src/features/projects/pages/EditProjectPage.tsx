import {useNavigate, useParams} from "react-router";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import {MOCK_PROJECTS} from "../mockProjects.ts";
import type {ProjectFormValues} from "../schema.ts";
import {MOCK_USER, MOCK_USERS} from "../../users/mockUser.ts";
import {SavePen} from "lucide-react";
import ProjectForm from "../components/ProjectForm.tsx";

const EditProjectPage = () => {



    const navigate = useNavigate();
    const {uuid} = useParams();

    const project = MOCK_PROJECTS.find((p) => p.uuid === uuid);

    if (!project) {
        return <PageNotFound/>
    }
    const projectValues : ProjectFormValues = {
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
        const allMembersUuids = [project.createdBy.uuid, ...data.membersUuids];

        project.name = data.name;
        project.description = data.description === "" ? null : data.description;
        project.status = data.status;
        project.dueDate = data.dueDate === "" ? null : data.dueDate;
        project.members = MOCK_USERS.filter((user) => allMembersUuids.includes(user.uuid));
        navigate(`/projects/${project.uuid}`);
    };



    return (
        <>
            <div className="container mx-auto min-[400px]:py-14 flex justify-center">
                <ProjectForm
                    title="Edit Project"
                    defaultValues={projectValues}
                    users={MOCK_USERS}
                    creatorUuid={project.createdBy.uuid}
                    showStatus={true}
                    buttonLabel="Save"
                    buttonIcon={<SavePen size={16} />}
                    onCancel={handleCancel}
                    onSubmit={handleSubmit}
                />

            </div>
        </>
    )
}

export default EditProjectPage;