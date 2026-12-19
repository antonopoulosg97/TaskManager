import type {ProjectTaskPriority} from "../../schemas/common.ts";


const PRIORITY: Record<ProjectTaskPriority, { label: string; className: string }> = {
    Low:      { label: "Low",      className: "bg-gray-100 text-gray-600" },
    Medium:   { label: "Medium",   className: "bg-yellow-100 text-yellow-700" },
    High:     { label: "High",     className: "bg-orange-100 text-orange-700" },
    Critical: { label: "Critical", className: "bg-red-100 text-red-700" },
};

interface PriorityBadgeProps {
    priority: ProjectTaskPriority;
}

const PriorityBadge = ({ priority }: PriorityBadgeProps) => {
    const { label, className } = PRIORITY[priority];

    return (
        <span className={`px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap ${className}`}>
            {label}
        </span>
    );
};

export default PriorityBadge;