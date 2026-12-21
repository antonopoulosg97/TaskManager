import TaskForm from "../components/TaskForm.tsx";
import {useNavigate, useParams} from "react-router";
import {MOCK_TASKS} from "../mockTasks.ts";
import {MOCK_PROJECTS} from "../../projects/mockProjects.ts";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import type {TaskFormValues} from "../schema.ts";
import {SavePen} from "lucide-react";

const EditTaskPage = () => {
    const navigate = useNavigate();
    const {uuid} = useParams();
    const task = MOCK_TASKS.find((t) => t.uuid === uuid);
    const project = MOCK_PROJECTS.find((p) => p.uuid === task?.projectUuid);

    if (!task || !project) {
        return <PageNotFound/>
    }

    const taskValues : TaskFormValues = {
        name: task.name,
        description: task.description ?? "",
        priority: task.priority,
        status: task.status,
        dueDate: task.dueDate ?? "",
        membersUuids: task.members.map((member) => member.uuid),
    }

    // προσωρινό: όταν έρθει το API, εδώ θα γίνεται το PUT /tasks/{uuid}
    const handleSubmit = (data: TaskFormValues) => {
        task.name = data.name;
        task.description = data.description === "" ? null : data.description;
        task.priority = data.priority;
        task.status = data.status;
        task.dueDate = data.dueDate === "" ? null : data.dueDate;
        task.members = project.members.filter((member) => data.membersUuids.includes(member.uuid));
        navigate(`/tasks/${task.uuid}`);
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