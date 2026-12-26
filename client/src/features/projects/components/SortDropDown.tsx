import { useEffect, useRef, useState } from "react";
import {Link, useSearchParams} from "react-router";

const OPTIONS = [
    { value: "", label: "Status" },
    { value: "DueDate", label: "Due date" },
    { value: "CreatedAt", label: "Newest" },
];

interface SortDropdownProps {
    sortBy: string;
}

const SortDropdown = ({ sortBy }: SortDropdownProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const current = OPTIONS.find((o) => o.value === sortBy) ?? OPTIONS[0];

    const [searchParams] = useSearchParams();

    const sortUrl = (value: string) => {
        const params = new URLSearchParams(searchParams);
        if (value) params.set("sortBy", value);
        else params.delete("sortBy");
        params.delete("page");
        return `?${params.toString()}`;
    };

    useEffect(() => {
        if (!isOpen) return;

        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    return (
        <div ref={menuRef} className="relative">
            <button
                onClick={() => setIsOpen((prev) => !prev)}
                className={`border border-gray-300 rounded-2xl px-3 py-2 bg-white text-sm cursor-pointer whitespace-nowrap ${
                    isOpen ? "rounded-b-none border-b-transparent" : ""
                }`}
            >
                Sort: {current.label} ▾
            </button>

            {isOpen && (
                <div className="absolute left-0 right-0 top-full bg-white border border-gray-300 border-t-0 rounded-b-2xl shadow-md z-10">
                    {OPTIONS.map((option) => (
                        <Link
                            key={option.value}
                            to={sortUrl(option.value)}
                            onClick={() => setIsOpen(false)}
                            className={`block px-4 py-2 text-sm hover:bg-gray-100 ${
                                option.value === sortBy ? "font-semibold text-blue-600" : "text-gray-700"
                            }`}
                        >
                            {option.label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SortDropdown;