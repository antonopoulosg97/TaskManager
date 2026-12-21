import {useNavigate, useParams} from "react-router";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import {MOCK_PROJECTS} from "../../projects/mockProjects.ts";
import TaskForm from "../components/TaskForm.tsx";
import type {TaskFormValues} from "../schema.ts";
import {SquarePlus} from "lucide-react";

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
    const project = MOCK_PROJECTS.find((p) => p.uuid === uuid);

    if (!project) {
        return <PageNotFound/>
    }

    // προσωρινό: όταν έρθει το API, εδώ θα γίνεται το POST /tasks
    const handleSubmit = () => {
        navigate(`/projects/${project.uuid}`);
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