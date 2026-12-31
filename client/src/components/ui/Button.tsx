import type {ReactNode} from "react";

interface ButtonProps {
    label: string;
    type?: "button" | "submit";
    variant?: "login" | "primary" | "secondary" | "delete" | "edit" | "join" | "leave" | "cancel";
    onClick?: () => void;
    addClass?: string;
    icon?: ReactNode;
}

const VARIANTS = {
    login: "bg-yellow-400 py-2  ",
    primary: "bg-button-primary py-1.5 ",
    secondary: "bg-white border border-blue-500 text-blue-600 hover:bg-blue-50  py-1",
    delete:    "bg-red-500  text-white py-1",
    edit: "bg-brand text-white  py-1",
    join: "bg-emerald-600 text-white py-1 ",
    leave:"bg-white text-red-600 hover:bg-red-50  py-1",
    cancel: "bg-gray-200 text-gray-700  py-1",

};

const Button = ({label, type = "button", variant ="login", onClick, addClass="", icon}: ButtonProps) => {

    return (
        <>
            <button
                type={type}
                className={`inline-flex items-center  justify-center gap-1.5 px-4 rounded-md cursor-pointer transition-transform active:scale-95 ${VARIANTS[variant]} ${addClass}`}
                onClick={onClick}
            >
                {icon}
                <span className="pb-0.5">{label}</span>
            </button>
        </>
    )
}

export default Button