import type {ProjectTaskPriority} from "../../schemas/common.ts";


const PRIORITY: Record<ProjectTaskPriority, { label: string; className: string }> = {
    Low:      { label: "Low",      className: "bg-gray-100 text-gray-600" },
    Medium:   { label: "Medium",   className: "bg-yellow-100 text-yellow-700" },
    High:     { label: "High",     className: "bg-orange-100 text-orange-700" },
    Critical: { label: "Critical", className: "bg-red-100 text-red-700" },
};

interface PriorityBadgeProps {
    priority: ProjectTaskPriority;
    size?: "sm" | "md";
}

const SIZES = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
};

const PriorityBadge = ({ priority,size = "sm" }: PriorityBadgeProps) => {
    const { label, className } = PRIORITY[priority];


    return (
        <span className={`rounded-full font-medium whitespace-nowrap ${SIZES[size]} ${className}`}>
            {label}
        </span>
    );
};

export default PriorityBadge;