import {Link, useParams} from "react-router";
import PageNotFound from "../../../pages/PageNotFound.tsx";
import { MOCK_TASKS } from "../mockTasks.ts";
import ProjectActions from "../../projects/components/ProjectActions.tsx";
import Card from "../../../components/ui/Card.tsx";
import DetailsSidebar from "../../../components/ui/DetailsSidebar.tsx";

const TaskDetailsPage = () => {

    const { uuid } = useParams();
    const task = MOCK_TASKS.find((t) => t.uuid === uuid);

    if (!task) {
        return <PageNotFound/>
    }


    return (
        <>
            <div className="container mx-auto py-8 px-4">
                <div className="flex justify-between items-center py-2 mb-2 px-4">
                    <Link to={`/projects/${task.projectUuid}`} className="hover:underline underline-offset-3">
                        Back
                    </Link>
                    <ProjectActions isManager={true} isMember={true} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <Card addClass="lg:col-span-2 space-y-4">
                        <div className="border-b space-y-2 pb-2">
                            <h1 className="text-2xl">{task.name}</h1>
                        </div>
                        {task.description ? (
                            <p className="text-gray-600">{task.description}</p>
                        ) : (
                            <p className="text-gray-400 italic">No description</p>
                        )}
                    </Card>


                        <DetailsSidebar
                            priority={task.priority}
                            status={task.status}
                            dueDate={task.dueDate}
                            members={task.members}
                            createdBy={task.createdBy}
                            createdAt={task.createdAt}
                            membersLabel="Assigned to"
                            badgeSize="md"
                        />


                </div>


            </div>
        </>
    )
}

export default TaskDetailsPage;