import Card from "../../../components/ui/Card.tsx";
import { formatDate } from "../../../utils/formatDate.ts";
import type { ProjectReadOnly } from "../schema.ts";

interface ProjectSidebarProps {
    project: ProjectReadOnly;
}

const ProjectSidebar = ({ project }: ProjectSidebarProps) => {
    return (
        <Card addClass="space-y-4">
            <div className="border-b">
                <p className="text-xl">Due</p>
                <p>{project.dueDate ? formatDate(project.dueDate) : "No due date"}</p>
            </div>

            <div className="border-b">
                <p className="text-xl">Members ({project.members.length})</p>
                <ul className="max-h-60 overflow-y-auto">
                    {project.members.map((member) => (
                        <li key={member.uuid}>
                            {member.firstname} {member.lastname}
                        </li>
                    ))}
                </ul>
            </div>

            <div>
                <p>Created By</p>
                <p>
                    {project.createdBy.firstname} {project.createdBy.lastname}, {formatDate(project.createdAt)}
                </p>
            </div>
        </Card>
    );
};

export default ProjectSidebar;