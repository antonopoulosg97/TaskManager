import type {WorkStatus} from "../../schemas/common.ts";


const STATUS: Record<WorkStatus, { label: string; className: string }> = {
    Todo:       { label: "To do",       className: "bg-gray-100 text-gray-700" },
    InProgress: { label: "In progress", className: "bg-blue-100 text-blue-700" },
    Done:       { label: "Done",        className: "bg-green-100 text-green-700" },
    Cancelled:  { label: "Cancelled",   className: "bg-red-100 text-red-700" },
};

interface StatusBadgeProps {
    status: WorkStatus;
    size?: "sm" | "md";
}

const SIZES = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
};

const StatusBadge = ({ status, size = "sm" }: StatusBadgeProps) => {
    const { label, className } = STATUS[status];

    return (
        <span className={`rounded-full font-medium whitespace-nowrap ${SIZES[size]} ${className}`}>
            {label}
        </span>
    );
};

export default StatusBadge;