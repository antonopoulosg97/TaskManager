import { Link } from "react-router";
import StatusBadge from "../../../components/ui/StatusBadge.tsx";
import PriorityBadge from "../../../components/ui/PriorityBadge.tsx";
import { formatDate } from "../../../utils/formatDate.ts";
import type { TaskSummary } from "../schema.ts";

interface TaskListProps {
    tasks: TaskSummary[];
}

const TaskList = ({ tasks }: TaskListProps) => {
    if (tasks.length === 0) {
        return (
            <div className="border border-dashed border-gray-300 rounded-md p-6 text-center">
                <p className="text-gray-400 italic">No tasks</p>
            </div>
        );
    }

    return (
        <div className="border p-2 max-h-96 overflow-y-auto  border-gray-300 rounded-md  ">
            <div className="flex items-center justify-between px-2 pb-2 text-xs text-gray-500 ">
                <span>Title</span>
                <div className="flex items-center gap-2">
                    <span className="hidden sm:block w-24 text-center">Due</span>
                    <span className="w-20 text-center">Priority</span>
                    <span className="w-24 text-center">Status</span>
                </div>
            </div>

            <ul className="space-y-1.5 ">
                {tasks.map((task) => (
                    <li key={task.uuid}>
                        <Link
                            to={`/tasks/${task.uuid}`}
                            className="flex items-center justify-between px-2 py-1.5 rounded hover:bg-gray-50"
                        >
                            <span>{task.name}</span>

                            <div className="flex items-center gap-2">
                                <span className="hidden sm:block w-24 text-center text-xs text-gray-500">
                                    {task.dueDate ? formatDate(task.dueDate) : "—"}
                                </span>
                                <div className="w-20 flex justify-center">
                                    <PriorityBadge priority={task.priority} />
                                </div>
                                <div className="w-24 flex justify-center">
                                    <StatusBadge status={task.status} />
                                </div>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TaskList;