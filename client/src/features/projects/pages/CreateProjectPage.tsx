import ProjectForm from "../components/ProjectForm.tsx";
import type {ProjectFormValues} from "../schema.ts";
import {MOCK_USER, MOCK_USERS} from "../../users/mockUser.ts";
import {SquarePlus} from "lucide-react";
import {useNavigate} from "react-router";


const EMPTY_PROJECT: ProjectFormValues = {
    name: "",
    description: "",
    status: "Todo",
    dueDate: "",
    membersUuids: [],
};



const CreateProjectPage = () => {

    const navigate = useNavigate();

    // προσωρινό: όταν έρθει το API, εδώ θα γίνεται το POST  /projects
    const handleSubmit = () => {
        navigate("/projects");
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
                    users={MOCK_USERS}
                    creatorUuid={MOCK_USER.uuid}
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