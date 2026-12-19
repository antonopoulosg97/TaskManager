import type {WorkStatus} from "../../schemas/common.ts";


const STATUS: Record<WorkStatus, { label: string; className: string }> = {
    Todo:       { label: "To do",       className: "bg-gray-100 text-gray-700" },
    InProgress: { label: "In progress", className: "bg-blue-100 text-blue-700" },
    Done:       { label: "Done",        className: "bg-green-100 text-green-700" },
    Cancelled:  { label: "Cancelled",   className: "bg-red-100 text-red-700" },
};

interface StatusBadgeProps {
    status: WorkStatus;
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
    const { label, className } = STATUS[status];

    return (
        <span className={`px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${className}`}>
            {label}
        </span>
    );
};

export default StatusBadge;