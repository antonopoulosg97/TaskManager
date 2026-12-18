import { Link } from "react-router";
import type { ProjectReadOnlyDTO } from "../../../types/api.ts";
import StatusBadge from "../../../components/ui/StatusBadge.tsx";
import { formatDate} from "../../../utils/formatDate.ts";

interface ProjectCardProps {
    project: ProjectReadOnlyDTO;
}

const MAX_AVATARS = 4;

const ProjectCard = ({ project }: ProjectCardProps) => {
    const visibleMembers = project.members.slice(0, MAX_AVATARS);
    const hiddenCount = project.members.length - MAX_AVATARS;

    return (
        <Link
            to={`/projects/${project.uuid}`}
            className="bg-white rounded-lg shadow-md p-6 flex flex-col gap-3 hover:shadow-lg transition-shadow"
        >
            <div className="flex justify-between items-start gap-2">
                <h3 className="font-bold text-lg">{project.name}</h3>
                <StatusBadge status={project.status} />
            </div>

            <p className="text-sm text-gray-600 line-clamp-2">
                {project.description ?? "No description"}
            </p>

            <div className="flex justify-between text-sm text-gray-500">
                <span>{project.dueDate ? `Due ${formatDate(project.dueDate)}` : "No due date"}</span>
                <span>{project.taskCount} tasks</span>
            </div>

            <div className="flex -space-x-2">
                {visibleMembers.map((member) => (
                    <div
                        key={member.uuid}
                        title={`${member.firstname} ${member.lastname}`}
                        className="w-8 h-8 rounded-full bg-gray-500 text-white text-xs flex items-center justify-center border-2 border-white"
                    >
                        {`${member.firstname[0]}${member.lastname[0]}`.toUpperCase()}
                    </div>
                ))}
                {hiddenCount > 0 && (
                    <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-700 text-xs flex items-center justify-center border-2 border-white">
                        +{hiddenCount}
                    </div>
                )}
            </div>
        </Link>
    );
};

export default ProjectCard;