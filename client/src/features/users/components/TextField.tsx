import type {ComponentProps} from "react";

interface TextFieldProps extends ComponentProps<"input"> {
    id: string;
    label: string;
    error?: string;
    addClass?: string;
}

const TextField = ({ id, label, type = "text", error, addClass = "", ...rest }: TextFieldProps) => {
    return (
        <div className={`flex flex-col gap-1 ${addClass}`}>
            <label htmlFor={id} className="text-sm text-gray-600">
                {label}
            </label>
            <input
                id={id}
                type={type}
                {...rest}
                aria-invalid={!!error}
                className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:bg-gray-100 disabled:text-gray-500 ${error ? "border-red-500" : "border-gray-300"}`}
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
    );
};

export default TextField;