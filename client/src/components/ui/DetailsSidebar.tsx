import Card from "./Card.tsx";
import StatusBadge from "./StatusBadge.tsx";
import PriorityBadge from "./PriorityBadge.tsx";
import { formatDate } from "../../utils/formatDate.ts";
import type { UserSummary } from "../../features/users/schema.ts";
import type { WorkStatus, ProjectTaskPriority } from "../../schemas/common.ts";
import {Link} from "react-router";

interface DetailsSidebarProps {
    status?: WorkStatus;
    priority?: ProjectTaskPriority;
    dueDate: string | null;
    members: UserSummary[];
    createdBy: UserSummary;
    createdAt: string;
    membersLabel: string;
    badgeSize?: "sm" | "md";
}

const DetailsSidebar = ({ status, priority, dueDate, members, createdBy, createdAt, membersLabel, badgeSize = "md" }: DetailsSidebarProps) => {
    return (
        <Card addClass="space-y-4">
            {status && (
                <div className="border-b flex items-center justify-between py-1">
                    <p className="text-xl">Status</p>
                    <StatusBadge status={status} size={badgeSize} />
                </div>
            )}

            {priority && (
                <div className="border-b flex items-center justify-between py-1">
                    <p className="text-xl">Priority</p>
                    <PriorityBadge priority={priority} size={badgeSize} />
                </div>
            )}

            <div className="border-b">
                <p className="text-xl">Due</p>
                <p>{dueDate ? formatDate(dueDate) : "No due date"}</p>
            </div>

            <div className="border-b">
                <p className="text-xl">{membersLabel} ({members.length})</p>
                {members.length === 0 ? (
                    <p>Unassigned</p>
                ) : (
                    <ul className="max-h-60 overflow-y-auto">
                        {members.map((member) => (
                            <li key={member.uuid}>
                                <Link to={`/users/${member.uuid}`} className="hover:underline underline-offset-3">
                                    {member.firstname} {member.lastname}
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div>
                <p>Created By</p>
                <p>
                    <Link to={`/users/${createdBy.uuid}`} className="hover:underline underline-offset-3">
                        {createdBy.firstname} {createdBy.lastname}
                    </Link>, {formatDate(createdAt)}
                </p>
            </div>
        </Card>
    );
};

export default DetailsSidebar;