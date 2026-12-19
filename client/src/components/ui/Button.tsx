interface ButtonProps {
    label: string;
    type?: "button" | "submit";
    variant?: "login" | "primary" | "secondary";
    onClick?: () => void;
    addClass?: string;
}

const VARIANTS = {
    login: "bg-yellow-400 py-2  ",
    primary: "bg-green-400 py-1.5 ",
    secondary: "bg-white border border-blue-500 text-blue-600 hover:bg-blue-50 text-sm px-3 py-1",

};

const Button = ({label, type = "button", variant ="login", onClick, addClass=""}: ButtonProps) => {

    return (
        <>
            <button
                type={type}
                className={`px-4  rounded-md cursor-pointer transition-transform active:scale-95 ${VARIANTS[variant]} ${addClass}`}
                onClick={onClick}
            >
                {label}
            </button>
        </>
    )
}

export default Button